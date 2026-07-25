(function () {
    'use strict';
  
    angular
      .module('moneyQuestApp', [])
      .controller('MainController', MainController);
  
    MainController.$inject = ['$scope', '$timeout'];
  
    function MainController($scope, $timeout) {
      var vm = this;
  
      // Authentication & App State
      vm.isLoggedIn = false;
      vm.authMode = 'login'; // 'login' or 'signup'
      vm.activeTab = 'dashboard';
      vm.darkMode = false;
      vm.editingId = null;
  
      vm.loginData = {
        email: '',
        password: ''
      };
  
      vm.signupData = {
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
      };
  
      vm.setAuthMode = function (mode) {
        vm.authMode = mode;
      };
  
      vm.login = function (formCtrl) {
        if (formCtrl && formCtrl.$invalid) return;
        vm.isLoggedIn = true;
        vm.setTab('dashboard');
      };
  
      vm.signup = function (formCtrl) {
        if (formCtrl && formCtrl.$invalid) return;
        if (vm.signupData.password !== vm.signupData.confirmPassword) return;
  
        // Automatically log the user in after successful registration
        vm.isLoggedIn = true;
        vm.setTab('dashboard');
      };
  
      vm.logout = function () {
        vm.isLoggedIn = false;
        vm.authMode = 'login';
        vm.loginData = { email: '', password: '' };
        vm.signupData = { fullName: '', email: '', password: '', confirmPassword: '' };
      };
  
      vm.categories = ['Food & Dining', 'Shopping', 'Transportation', 'Bills & Utilities', 'Entertainment', 'Healthcare', 'Salary', 'Investment', 'Other'];
      vm.paymentMethods = ['UPI', 'Credit Card', 'Debit Card', 'Cash', 'Net Banking'];
  
      vm.budgets = {
        'Food & Dining': 8000,
        'Shopping': 5000,
        'Transportation': 3000,
        'Bills & Utilities': 6000,
        'Entertainment': 4000,
        'Healthcare': 5000,
        'Salary': 0,
        'Investment': 0,
        'Other': 2000
      };
  
      vm.transactions = [
        { id: 1, title: 'Monthly Stipend', type: 'income', category: 'Salary', amount: 45000, paymentMethod: 'Net Banking', date: new Date(2026, 2, 1) },
        { id: 2, title: 'Grocery Run', type: 'expense', category: 'Food & Dining', amount: 2450, paymentMethod: 'UPI', date: new Date(2026, 2, 3) },
        { id: 3, title: 'Wi-Fi Bill', type: 'expense', category: 'Bills & Utilities', amount: 999, paymentMethod: 'Credit Card', date: new Date(2026, 2, 5) },
        { id: 4, title: 'Sneakers Purchase', type: 'expense', category: 'Shopping', amount: 3200, paymentMethod: 'Debit Card', date: new Date(2026, 2, 8) }
      ];
  
      vm.form = {
        title: '',
        type: 'expense',
        category: '',
        amount: null,
        paymentMethod: '',
        date: new Date()
      };
  
      vm.setTab = function (tabName) {
        vm.activeTab = tabName;
        if (tabName === 'summary' && vm.isLoggedIn) {
          refreshChart();
        }
      };
  
      vm.toggleDarkMode = function () {
        vm.darkMode = !vm.darkMode;
        if (vm.activeTab === 'summary' && vm.isLoggedIn) {
          refreshChart();
        }
      };
  
      vm.totalIncome = function () {
        return vm.transactions
          .filter(function (t) { return t.type === 'income'; })
          .reduce(function (sum, t) { return sum + (t.amount || 0); }, 0);
      };
  
      vm.totalExpense = function () {
        return vm.transactions
          .filter(function (t) { return t.type === 'expense'; })
          .reduce(function (sum, t) { return sum + (t.amount || 0); }, 0);
      };
  
      vm.currentBalance = function () {
        return vm.totalIncome() - vm.totalExpense();
      };
  
      vm.spentInCategory = function (category) {
        return vm.transactions
          .filter(function (t) { return t.type === 'expense' && t.category === category; })
          .reduce(function (sum, t) { return sum + (t.amount || 0); }, 0);
      };
  
      vm.isOverBudget = function (category) {
        var limit = parseFloat(vm.budgets[category]) || 0;
        var spent = vm.spentInCategory(category);
        return limit > 0 && spent > limit;
      };
  
      vm.savingsRate = function () {
        var income = vm.totalIncome();
        if (!income) return 0;
        var balance = vm.currentBalance();
        if (balance <= 0) return 0;
        return Math.min(Math.round((balance / income) * 100), 100);
      };
  
      vm.highestExpenseCategory = function () {
        var highestCat = '';
        var maxSpent = 0;
        vm.categories.forEach(function (cat) {
          var spent = vm.spentInCategory(cat);
          if (spent > maxSpent) {
            maxSpent = spent;
            highestCat = cat;
          }
        });
        return highestCat;
      };
  
      vm.mostUsedPaymentMethod = function () {
        var counts = {};
        var topMethod = '';
        var maxCount = 0;
        vm.transactions.forEach(function (t) {
          if (t.paymentMethod) {
            counts[t.paymentMethod] = (counts[t.paymentMethod] || 0) + 1;
            if (counts[t.paymentMethod] > maxCount) {
              maxCount = counts[t.paymentMethod];
              topMethod = t.paymentMethod;
            }
          }
        });
        return topMethod;
      };
  
      vm.moneyPersonality = function () {
        var topCat = vm.highestExpenseCategory();
        if (topCat === 'Food & Dining') return { emoji: '🍔', title: 'Foodie Adventurer', description: 'Your flavor journey takes center stage. Balance dining with savings goals!' };
        if (topCat === 'Shopping') return { emoji: '🛍️', title: 'Style Curator', description: 'Retail choices add flair! Keep an eye on non-essential purchases.' };
        return { emoji: '⚖️', title: 'Balanced Manager', description: 'Your spending is well-distributed across daily categories.' };
      };
  
      vm.whimsicalBadge = function () {
        var rate = vm.savingsRate();
        if (rate >= 50) return { emoji: '🧙‍♂️', title: 'Money Wizard', quote: 'Your treasure vault is rock solid!' };
        if (rate >= 25) return { emoji: '🐿️', title: 'Clever Saver', quote: 'Stashing gold away like a pro!' };
        return { emoji: '💸', title: 'Wild Spender', quote: 'Keep an eye on flying coins!' };
      };
  
      vm.submitTransaction = function (formCtrl) {
        if (formCtrl && formCtrl.$invalid) return;
  
        if (vm.editingId) {
          var idx = vm.transactions.findIndex(function (t) { return t.id === vm.editingId; });
          if (idx !== -1) {
            vm.transactions[idx] = {
              id: vm.editingId,
              title: vm.form.title,
              type: vm.form.type,
              category: vm.form.category,
              amount: parseFloat(vm.form.amount),
              paymentMethod: vm.form.paymentMethod,
              date: new Date(vm.form.date)
            };
          }
          vm.editingId = null;
        } else {
          vm.transactions.push({
            id: Date.now(),
            title: vm.form.title,
            type: vm.form.type,
            category: vm.form.category,
            amount: parseFloat(vm.form.amount),
            paymentMethod: vm.form.paymentMethod,
            date: new Date(vm.form.date)
          });
        }
  
        vm.resetForm(formCtrl);
        refreshChart();
      };
  
      vm.editTransaction = function (txn) {
        vm.editingId = txn.id;
        vm.form = {
          title: txn.title,
          type: txn.type,
          category: txn.category,
          amount: txn.amount,
          paymentMethod: txn.paymentMethod,
          date: new Date(txn.date)
        };
        vm.setTab('transactions');
      };
  
      vm.cancelEdit = function () {
        vm.editingId = null;
        vm.resetForm();
      };
  
      vm.deleteTransaction = function (id) {
        vm.transactions = vm.transactions.filter(function (t) { return t.id !== id; });
        if (vm.editingId === id) vm.cancelEdit();
        refreshChart();
      };
  
      vm.resetForm = function (formCtrl) {
        vm.form = {
          title: '',
          type: 'expense',
          category: '',
          amount: null,
          paymentMethod: '',
          date: new Date()
        };
        if (formCtrl) {
          formCtrl.$setPristine();
          formCtrl.$setUntouched();
        }
      };
  
      // Chart logic
      vm.whimsicalColors = ['#d2f883', '#ffc2df', '#bfe8ff', '#ffe396', '#e2d2fe'];
      var chartInstance = null;
  
      vm.renderPieChart = function () {
        var canvas = document.getElementById('expensePieChart');
        if (!canvas) return;
  
        var ctx = canvas.getContext('2d');
        var activeCategories = vm.getActiveExpenseCategories();
        var dataPoints = activeCategories.map(function (cat) { return vm.spentInCategory(cat); });
  
        if (chartInstance) chartInstance.destroy();
  
        if (dataPoints.length === 0) {
          activeCategories = ['No Expenses Logged'];
          dataPoints = [1];
        }
  
        chartInstance = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: activeCategories,
            datasets: [{
              data: dataPoints,
              backgroundColor: vm.whimsicalColors.slice(0, dataPoints.length),
              borderWidth: 2.5,
              borderColor: '#1e1e1e',
              hoverOffset: 12
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom' }
            }
          }
        });
      };
  
      vm.getActiveExpenseCategories = function () {
        return vm.categories.filter(function (cat) { return vm.spentInCategory(cat) > 0; });
      };
  
      vm.getCategoryColor = function (index) {
        return vm.whimsicalColors[index % vm.whimsicalColors.length];
      };
  
      vm.highlightChartSlice = function (index) {
        if (!chartInstance) return;
        chartInstance.setActiveElements([{ datasetIndex: 0, index: index }]);
        chartInstance.tooltip.setActiveElements([{ datasetIndex: 0, index: index }]);
        chartInstance.update();
      };
  
      function refreshChart() {
        $timeout(function () { vm.renderPieChart(); }, 50);
      }
    }
  })();