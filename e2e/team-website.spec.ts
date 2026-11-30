import { test, expect } from "@playwright/test";

test.describe("Team Portfolio Website (AC1–AC5)", () => {
  test("AC1–AC4: Hero, 4 Members, Role Filter, Detail Modal & Contact Email", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // AC1: Hero / About Section
    await expect(page.getByRole("heading", { name: /ADLC01 Team/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Khám phá 4 thành viên/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /nguyenlekythu3229@gmail\.com/i }).first()).toBeVisible();

    // AC2: 4 Member Cards (PM, BA, FE, BE)
    await expect(page.getByTestId("member-card-PM")).toBeVisible();
    await expect(page.getByTestId("member-card-BA")).toBeVisible();
    await expect(page.getByTestId("member-card-FE")).toBeVisible();
    await expect(page.getByTestId("member-card-BE")).toBeVisible();

    // AC3: Role Filter
    await page.getByRole("button", { name: "FE", exact: true }).click();
    await expect(page.getByTestId("member-card-FE")).toBeVisible();
    await expect(page.getByTestId("member-card-PM")).toHaveCount(0);

    await page.getByRole("button", { name: "Tất cả (All)" }).click();
    await expect(page.getByTestId("member-card-PM")).toBeVisible();
    await expect(page.getByTestId("member-card-BE")).toBeVisible();

    // AC2 + AC4: Open Detail Modal from API
    await page.getByTestId("member-card-PM").getByRole("button", { name: "Xem chi tiết" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Profile Website Giới thiệu Team/i)).toBeVisible();
    await expect(dialog.getByText(/nguyenlekythu3229@gmail\.com/i)).toBeVisible();

    // Close Modal
    await page.getByRole("button", { name: "Đóng cửa sổ" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("AC5: Responsive layout on Mobile (375px)", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(page.getByTestId("member-card-PM")).toBeVisible();

    // Verify no horizontal overflow on mobile
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasOverflow).toBe(false);
  });
});
