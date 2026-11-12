package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class AccountsPage extends BasePage {

  private static final By HEADING = By.xpath("//h1[normalize-space()='Account Details']");
  private static final By TOTAL_BALANCE = By.xpath(
      "//*[@data-slot='card'][.//*[normalize-space()='Across all your accounts']]//div[contains(@class,'text-3xl')]");
  private static final By TRANSFER = By.xpath("(//button[normalize-space()='Transfer'])[1]");
  private static final By TRANSACTIONS_TAB = By.xpath("//*[@role='tab' and normalize-space()='Transactions']");
  private static final By TYPE_FILTER = By.xpath("//button[@role='combobox' and normalize-space()='All Types']");

  public AccountsPage(WebDriver driver) {
    super(driver);
  }

  AccountsPage waitUntilLoaded() {
    visible(HEADING);
    return this;
  }

  public boolean isDisplayed() {
    return isVisible(HEADING);
  }

  public String totalBalance() {
    return textOf(TOTAL_BALANCE);
  }

  /** Balance shown on the card for the named bank account. */
  public String balanceOf(String accountName) {
    return textOf(By.xpath("//*[@data-slot='card'][.//*[@data-slot='card-title' and normalize-space()="
        + literal(accountName) + "]]//p[contains(@class,'text-2xl')]"));
  }

  public boolean listsAccount(String accountName) {
    return isVisible(By.xpath("//*[@data-slot='card-title' and normalize-space()=" + literal(accountName) + "]"));
  }

  public AccountsPage openTransactions() {
    click(TRANSACTIONS_TAB);
    return this;
  }

  public AccountsPage filterTransactionsBy(String type) {
    choose(TYPE_FILTER, type);
    return this;
  }

  private static By transaction(String description) {
    return By.xpath("//div[@role='tabpanel']//p[normalize-space()=" + literal(description) + "]");
  }

  public boolean showsTransaction(String description) {
    return isVisible(transaction(description));
  }

  public boolean hidesTransaction(String description) {
    return isGone(transaction(description));
  }

  public TransferDialog openTransfer() {
    click(TRANSFER);
    return new TransferDialog(driver).waitUntilOpen();
  }
}
