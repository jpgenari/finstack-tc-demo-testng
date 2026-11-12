package com.finstack.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.finstack.base.BaseTest;
import com.finstack.pages.DashboardPage;
import org.testng.annotations.Test;

public class DashboardTest extends BaseTest {

  @Test(description = "TC-04 Dashboard shows total balance, spending summary and quick actions")
  public void dashboardShowsBalanceAndQuickActions() {
    DashboardPage dashboard = openLogin().signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD);

    assertEquals(dashboard.totalBalance(), "$58,540.32");
    assertTrue(dashboard.showsMonthlySpending(), "Monthly Spending card should be visible");
    assertTrue(dashboard.showsQuickActions(), "Quick Actions with Send Money and Add Transaction should be visible");
  }
}
