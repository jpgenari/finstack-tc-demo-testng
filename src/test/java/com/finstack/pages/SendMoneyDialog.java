package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;

public class SendMoneyDialog extends BasePage {

  private static final String DIALOG = "//div[@role='dialog']";
  private static final By TITLE = By.xpath(DIALOG + "//h2[normalize-space()='Send Money']");
  private static final By AMOUNT = By.xpath(DIALOG + "//input[@id='amount']");
  private static final By FROM_ACCOUNT = By.xpath("(" + DIALOG + "//button[@role='combobox'])[1]");
  private static final By RECIPIENT = By.xpath(DIALOG + "//input[@id='recipient']");
  private static final By MEMO = By.xpath(DIALOG + "//textarea[@id='memo']");
  private static final By SEND = By.xpath(DIALOG + "//button[normalize-space()='Send Money']");

  public SendMoneyDialog(WebDriver driver) {
    super(driver);
  }

  SendMoneyDialog waitUntilOpen() {
    visible(TITLE);
    return this;
  }

  public SendMoneyDialog enterAmount(String amount) {
    type(AMOUNT, amount);
    return this;
  }

  public SendMoneyDialog fromAccount(String account) {
    choose(FROM_ACCOUNT, account);
    return this;
  }

  public SendMoneyDialog toRecipient(String recipient) {
    type(RECIPIENT, recipient);
    return this;
  }

  public SendMoneyDialog withMemo(String memo) {
    type(MEMO, memo);
    return this;
  }

  public void send() {
    click(SEND);
  }

  /** Submits the form from the keyboard, like a user pressing Enter in the last field. */
  public void submitWithEnter() {
    visible(RECIPIENT).sendKeys(Keys.ENTER);
  }

  public boolean isOpen() {
    return isVisible(TITLE);
  }

  public boolean isClosed() {
    return isGone(TITLE);
  }
}
