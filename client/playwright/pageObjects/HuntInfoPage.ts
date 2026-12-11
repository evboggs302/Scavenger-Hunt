import { expect, Locator, Page } from "@e2e/e2eTest";
import { HuntPage } from "./HuntPageObject";
import { HuntFragment } from "@generated/graphql";
import dayjs, { type Dayjs } from "dayjs";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const parseMonthDayYear = (value: string) => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);
  const parsed = dayjs(new Date(year, month - 1, day));
  return parsed.isValid() && parsed.date() === day ? parsed : null;
};

const monthIndex = (value: Dayjs) => value.year() * 12 + value.month();

type HuntFormValues = {
  name: string;
  startDate: string;
  endDate: string;
  recallMessage: string;
  multipleDays: boolean;
};

export class HuntInfoPage extends HuntPage {
  readonly dialog: Locator;
  private readonly hunt: HuntFragment;
  private originalFormValues: HuntFormValues;

  constructor(page: Page, hunt: HuntFragment) {
    super(page, hunt._id);
    this.dialog = this.page.getByRole("dialog", { name: "Update Hunt" });
    this.hunt = hunt;
    this.originalFormValues = {
      name: hunt.name,
      startDate: dayjs(hunt.start_date).format("MM/DD/YYYY"),
      endDate: dayjs(hunt.end_date).format("MM/DD/YYYY"),
      recallMessage: hunt.recall_message,
      multipleDays: dayjs(hunt.end_date).isAfter(hunt.start_date),
    };
  }

  async goto() {
    await this.gotoContentPage();
  }

  async openEditDialog() {
    const button = this.page.getByRole("button", {
      name: "Edit details",
    });

    await button.click();
    await this.dialog.waitFor({ state: "visible" });
  }

  /**
   * @todo Add validaiton for the changing of "isMultipleDays" checkbox
   */
  async setHuntValues(newValues?: HuntFormValues) {
    const values: HuntFormValues = {
      ...this.originalFormValues,
      ...newValues,
    };

    await this.dialog.getByLabel("Hunt name").fill(values.name);
    if (this.originalFormValues.multipleDays !== values.multipleDays) {
      await this.dialog.getByRole("checkbox").check();
    }
    await this.chooseDateTime("update-hunt-start", values.startDate);
    if (values.multipleDays) {
      await this.chooseDateTime("update-hunt-end", values.endDate);
    }
    await this.dialog
      .getByTestId("update-hunt-recall-message")
      .fill(values.recallMessage);
  }

  /**
   * DateTimePicker is a button that opens a calendar. Values stay MM/DD/YYYY
   * in the page object; the control shows them as MM/DD/YYYY hh:mm A and the
   * form still submits a UTC ISO string.
   */
  private async chooseDateTime(testId: string, mmddyyyy: string) {
    const target = parseMonthDayYear(mmddyyyy);
    if (!target) {
      throw new Error(`Invalid hunt date "${mmddyyyy}"`);
    }

    await this.dialog.getByTestId(testId).click();

    const popup = this.page.getByRole("dialog").last();
    const header = popup.getByRole("button", {
      name: /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/,
    });
    await header.waitFor({ state: "visible" });

    for (let step = 0; step < 36; step += 1) {
      const label = (await header.innerText()).replace(/\s+/g, " ").trim();
      const [monthName, yearText] = label.split(" ");
      const shownMonth = MONTHS.indexOf(monthName);
      const shownYear = Number(yearText);
      if (shownMonth < 0 || !Number.isInteger(shownYear)) {
        throw new Error(`Unexpected calendar header "${label}"`);
      }
      const shown = shownYear * 12 + shownMonth;
      const targetMonth = monthIndex(target);
      if (shown === targetMonth) break;
      const direction = targetMonth > shown ? "next" : "previous";
      await popup
        .locator(`button[data-direction="${direction}"]`)
        .evaluate((button: HTMLButtonElement) => button.click());
      await expect(header).not.toHaveText(label, { timeout: 2_000 });
      if (step === 35) {
        throw new Error(`Could not reach ${target.format("MMMM YYYY")}`);
      }
    }

    await popup
      .getByRole("button", {
        name: target.format("D MMMM YYYY"),
        exact: true,
      })
      .click();
    if (await header.isVisible()) {
      await popup.getByRole("button").last().click();
    }
    await header.waitFor({ state: "hidden" });
  }

  async resetInfo() {
    await this.openEditDialog();
    await this.setHuntValues();
    await this.dialog.getByRole("button", { name: "Update hunt" }).click();
    await this.dialog.waitFor({ state: "hidden" });
  }
}
