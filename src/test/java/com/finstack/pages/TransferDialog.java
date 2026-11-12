package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class TransferDialog extends BasePage {

  private static final String DIALOG = "//div[@role='dialog']";
  private static final By TITLE = By.xpath(DIALOG + "//h2[normalize-space()='Transfer Money']");
  private static final By AMOUNT = By.xpath(DIALOG + "//input[@id='amount']");
  private static final By FROM_ACCOUNT = By.xpath("(" + DIALOG + "//button[@role='combobox'])[1]");
  private static final By TO_ACCOUNT = By.xpath("(" + DIALOG + "//button[@role='combobox'])[2]");
  private static final By SUMMARY = By.xpath(DIALOG + "//*[@data-slot='card-content']");
  private static final By TRANSFER_NOW = By.xpath(DIALOG + "//button[normalize-space()='Transfer Now']");

  public TransferDialog(WebDriver driver) {
    super(driver);
  }

  TransferDialog waitUntilOpen() {
    visible(TITLE);
    return this;
  }

  public TransferDialog enterAmount(String amount) {
    type(AMOUNT, amount);
    return this;
  }

  public TransferDialog from(String account) {
    choose(FROM_ACCOUNT, account);
    return this;
  }

  public TransferDialog to(String account) {
    choose(TO_ACCOUNT, account);
    return this;
  }

  /** e.g. "Main Checking High-Yield Savings $500". */
  public String summary() {
    return textOf(SUMMARY).replaceAll("\\s+", " ");
  }

  public void transferNow() {
    click(TRANSFER_NOW);
  }

  public boolean isOpen() {
    return isVisible(TITLE);
  }
}
