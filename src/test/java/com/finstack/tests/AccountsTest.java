package com.finstack.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.finstack.base.BaseTest;
import com.finstack.pages.AccountsPage;
import org.testng.annotations.Test;

public class AccountsTest extends BaseTest {

  private AccountsPage openAccounts() {
    return openLogin().signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD).sidebar().goToAccounts();
  }

  @Test(description = "TC-07 Accounts page lists every bank account with its balance")
  public void accountsPageListsAllAccounts() {
    AccountsPage accounts = openAccounts();

    assertEquals(accounts.totalBalance(), "72,681.25");
    assertTrue(accounts.listsAccount("Main Checking"), "Main Checking should be listed");
    assertEquals(accounts.balanceOf("Main Checking"), "$12,450.75");
    assertTrue(accounts.listsAccount("High-Yield Savings"), "High-Yield Savings should be listed");
    assertTrue(accounts.listsAccount("Emergency Fund"), "Emergency Fund should be listed");
  }

  @Test(description = "TC-08 Filtering transactions by Transfers shows only transfers")
  public void filterTransactionsByTransfers() {
    AccountsPage accounts = openAccounts().openTransactions();
    assertTrue(accounts.showsTransaction("Salary Deposit"), "All transactions should show before filtering");

    accounts.filterTransactionsBy("Transfers");

    assertTrue(accounts.showsTransaction("Online Transfer"), "Transfers should remain listed");
    assertTrue(accounts.hidesTransaction("Salary Deposit"), "Non-transfer transactions should be filtered out");
  }
}
