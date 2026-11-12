package com.finstack.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class DashboardPage extends BasePage {

  private static final By GREETING = By.xpath("//h1[starts-with(normalize-space(),'Good morning')]");
  private static final By SUBTITLE = text("Let's manage your finances with confidence");
  private static final By HEADER_USER = By.tagName("header");
  private static final By TOTAL_BALANCE = By.cssSelector("[data-testid='total-balance']");
  private static final By MONTHLY_SPENDING = text("Monthly Spending");
  private static final By QUICK_ACTIONS = text("Quick Actions");
  private static final By SEND_MONEY = button("Send Money");
  private static final By ADD_TRANSACTION = button("Add Transaction");

  public DashboardPage(WebDriver driver) {
    super(driver);
  }

  DashboardPage waitUntilLoaded() {
    visible(GREETING);
    return this;
  }

  public String greeting() {
    return textOf(GREETING);
  }

  public boolean showsSubtitle() {
    return isVisible(SUBTITLE);
  }

  public String signedInUser() {
    return textOf(HEADER_USER);
  }

  public String totalBalance() {
    return textOf(TOTAL_BALANCE);
  }

  public boolean showsMonthlySpending() {
    return isVisible(MONTHLY_SPENDING);
  }

  public boolean showsQuickActions() {
    return isVisible(QUICK_ACTIONS) && isVisible(SEND_MONEY) && isVisible(ADD_TRANSACTION);
  }

  public SendMoneyDialog openSendMoney() {
    click(SEND_MONEY);
    return new SendMoneyDialog(driver).waitUntilOpen();
  }

  public Sidebar sidebar() {
    return new Sidebar(driver);
  }
}
