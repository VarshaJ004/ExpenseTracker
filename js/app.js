/* ==========================================
   TEAM 404 - EXPENSE TRACKER ANGULARJS CORE
   ========================================== */

angular.module('expenseTrackerApp', [])
    .controller('ExpenseController', ['$scope', '$timeout', function ($scope, $timeout) {

        // --- Loading Screen Fake State ---
        $scope.isLoading = true;
        $timeout(function () {
            $scope.isLoading = false;
        }, 1200);

        // --- Theme State ---
        $scope.isDarkMode = false;
        $scope.toggleDarkMode = function () {
            $scope.isDarkMode = !$scope.isDarkMode;
        };

        // --- System Date ---
        $scope.currentDate = new Date();

        // --- Master Categories List ---
        $scope.categoriesList = [
            'Food',
            'Shopping',
            'Transport',
            'Bills',
            'Health',
            'Education',
            'Entertainment',
            'Salary',
            'Investment',
            'Other'
        ];

        // --- Dynamic Category mapping based on Type ---
        $scope.incomeCategories = ['Salary', 'Investment', 'Other'];
        $scope.expenseCategories = ['Food', 'Shopping', 'Transport', 'Bills', 'Health', 'Education', 'Entertainment', 'Other'];

        $scope.getAvailableCategories = function () {
            if ($scope.form.type === 'Income') {
                return $scope.incomeCategories;
            } else if ($scope.form.type === 'Expense') {
                return $scope.expenseCategories;
            }
            return $scope.categoriesList;
        };

        $scope.onTypeChange = function () {
            // Reset category if it doesn't match new type
            $scope.form.category = '';
        };

        // --- Initial Sample Data (12+ realistic transactions) ---
        $scope.transactions = [
            { id: 'TRX-1001', title: 'Monthly Salary', type: 'Income', category: 'Salary', amount: 85000, paymentMethod: 'Net Banking', date: new Date(2026, 6, 1), description: 'July Corporate Salary credited' },
            { id: 'TRX-1002', title: 'Supermarket Groceries', type: 'Expense', category: 'Food', amount: 4200, paymentMethod: 'UPI', date: new Date(2026, 6, 3), description: 'Weekly household supplies' },
            { id: 'TRX-1003', title: 'Apartment Rent', type: 'Expense', category: 'Bills', amount: 22000, paymentMethod: 'Net Banking', date: new Date(2026, 6, 5), description: 'July rent transfer' },
            { id: 'TRX-1004', title: 'Freelance UI Project', type: 'Income', category: 'Investment', amount: 15000, paymentMethod: 'UPI', date: new Date(2026, 6, 8), description: 'Dashboard design milestone' },
            { id: 'TRX-1005', title: 'Fuel & Metro Pass', type: 'Expense', category: 'Transport', amount: 2500, paymentMethod: 'Card', date: new Date(2026, 6, 10), description: 'Monthly commute pass' },
            { id: 'TRX-1006', title: 'Online Course Subscription', type: 'Expense', category: 'Education', amount: 1999, paymentMethod: 'Card', date: new Date(2026, 6, 12), description: 'Advanced AngularJS Bootcamp' },
            { id: 'TRX-1007', title: 'Movie Night & Dinner', type: 'Expense', category: 'Entertainment', amount: 1800, paymentMethod: 'UPI', date: new Date(2026, 6, 15), description: 'Weekend outing with friends' },
            { id: 'TRX-1008', title: 'Pharmacy & Health Checkup', type: 'Expense', category: 'Health', amount: 3400, paymentMethod: 'Cash', date: new Date(2026, 6, 17), description: 'Routine checkup & vitamins' },
            { id: 'TRX-1009', title: 'Stock Dividend Payout', type: 'Income', category: 'Investment', amount: 3500, paymentMethod: 'Net Banking', date: new Date(2026, 6, 19), description: 'Quarterly mutual fund dividend' },
            { id: 'TRX-1010', title: 'New Sneakers', type: 'Expense', category: 'Shopping', amount: 4999, paymentMethod: 'Card', date: new Date(2026, 6, 21), description: 'Footwear purchase' },
            { id: 'TRX-1011', title: 'Electricity & Wi-Fi Bill', type: 'Expense', category: 'Bills', amount: 3200, paymentMethod: 'UPI', date: new Date(2026, 6, 22), description: 'Utility bills settlement' },
            { id: 'TRX-1012', title: 'Dining Out', type: 'Expense', category: 'Food', amount: 1650, paymentMethod: 'UPI', date: new Date(2026, 6, 23), description: 'Dinner with MCA colleagues' }
        ];

        // --- Monthly Budget Setting ---
        $scope.monthlyBudget = 45000;

        // --- Form Model & State ---
        function generateId() {
            return 'TRX-' + Math.floor(1000 + Math.random() * 9000);
        }

        $scope.isEditing = false;
        $scope.activeEditId = null;

        $scope.form = {
            id: generateId(),
            title: '',
            type: '',
            category: '',
            paymentMethod: '',
            amount: null,
            date: new Date(),
            description: ''
        };

        // --- Reset Form ---
        $scope.resetForm = function () {
            $scope.form = {
                id: generateId(),
                title: '',
                type: '',
                category: '',
                paymentMethod: '',
                amount: null,
                date: new Date(),
                description: ''
            };
            $scope.isEditing = false;
            $scope.activeEditId = null;
            if ($scope.transactionForm) {
                $scope.transactionForm.$setPristine();
                $scope.transactionForm.$setUntouched();
            }
        };

        // --- Save / Add / Update Transaction ---
        $scope.saveTransaction = function () {
            if ($scope.transactionForm.$invalid) {
                return;
            }

            if ($scope.isEditing) {
                // Update existing
                for (var i = 0; i < $scope.transactions.length; i++) {
                    if ($scope.transactions[i].id === $scope.activeEditId) {
                        $scope.transactions[i].title = $scope.form.title;
                        $scope.transactions[i].type = $scope.form.type;
                        $scope.transactions[i].category = $scope.form.category;
                        $scope.transactions[i].paymentMethod = $scope.form.paymentMethod;
                        $scope.transactions[i].amount = Number($scope.form.amount);
                        $scope.transactions[i].date = new Date($scope.form.date);
                        $scope.transactions[i].description = $scope.form.description;
                        break;
                    }
                }
            } else {
                // Push new transaction
                var newTxn = {
                    id: $scope.form.id,
                    title: $scope.form.title,
                    type: $scope.form.type,
                    category: $scope.form.category,
                    paymentMethod: $scope.form.paymentMethod,
                    amount: Number($scope.form.amount),
                    date: new Date($scope.form.date),
                    description: $scope.form.description || ''
                };
                $scope.transactions.unshift(newTxn);
            }

            $scope.resetForm();
        };

        // --- Edit Transaction ---
        $scope.editTransaction = function (t) {
            $scope.isEditing = true;
            $scope.activeEditId = t.id;
            $scope.form = {
                id: t.id,
                title: t.title,
                type: t.type,
                category: t.category,
                paymentMethod: t.paymentMethod,
                amount: t.amount,
                date: new Date(t.date),
                description: t.description
            };
            window.scrollTo({ top: 300, behavior: 'smooth' });
        };

        // --- Delete Transaction ---
        $scope.deleteTransaction = function (id) {
            if (confirm('Are you sure you want to delete transaction ' + id + '?')) {
                for (var i = 0; i < $scope.transactions.length; i++) {
                    if ($scope.transactions[i].id === id) {
                        $scope.transactions.splice(i, 1);
                        break;
                    }
                }
            }
        };

        // --- Search & Filters Model ---
        $scope.searchQuery = { title: '' };
        $scope.filterType = '';
        $scope.filterCategory = '';
        $scope.filterMethod = '';

        $scope.clearFilters = function () {
            $scope.searchQuery.title = '';
            $scope.filterType = '';
            $scope.filterCategory = '';
            $scope.filterMethod = '';
        };

        // --- Financial Calculations & Metrics ---
        $scope.getTotalIncome = function () {
            var total = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].type === 'Income') {
                    total += Number($scope.transactions[i].amount);
                }
            }
            return total;
        };

        $scope.getTotalExpense = function () {
            var total = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].type === 'Expense') {
                    total += Number($scope.transactions[i].amount);
                }
            }
            return total;
        };

        $scope.getBalance = function () {
            return $scope.getTotalIncome() - $scope.getTotalExpense();
        };

        $scope.getBudgetRemaining = function () {
            return $scope.monthlyBudget - $scope.getTotalExpense();
        };

        $scope.getBudgetPercentage = function () {
            if (!$scope.monthlyBudget || $scope.monthlyBudget <= 0) return 0;
            return ($scope.getTotalExpense() / $scope.monthlyBudget) * 100;
        };

        $scope.getHighestExpense = function () {
            var max = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].type === 'Expense' && $scope.transactions[i].amount > max) {
                    max = $scope.transactions[i].amount;
                }
            }
            return max;
        };

        $scope.getHighestIncome = function () {
            var max = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].type === 'Income' && $scope.transactions[i].amount > max) {
                    max = $scope.transactions[i].amount;
                }
            }
            return max;
        };

        $scope.getAverageExpense = function () {
            var count = 0;
            var total = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].type === 'Expense') {
                    total += $scope.transactions[i].amount;
                    count++;
                }
            }
            return count === 0 ? 0 : total / count;
        };

        $scope.getSavings = function () {
            return $scope.getTotalIncome() - $scope.getTotalExpense();
        };

        $scope.getLargestTransaction = function () {
            var max = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].amount > max) {
                    max = $scope.transactions[i].amount;
                }
            }
            return max;
        };

        $scope.getBudgetStatus = function () {
            var pct = $scope.getBudgetPercentage();
            if (pct <= 75) {
                return 'Within Budget';
            } else if (pct <= 100) {
                return 'Almost Full';
            } else {
                return 'Exceeded';
            }
        };

        // --- Category Specific Calculations ---
        $scope.getCategoryTotal = function (categoryName) {
            var total = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].category === categoryName && $scope.transactions[i].type === 'Expense') {
                    total += $scope.transactions[i].amount;
                }
            }
            return total;
        };

        $scope.getCategoryCount = function (categoryName) {
            var count = 0;
            for (var i = 0; i < $scope.transactions.length; i++) {
                if ($scope.transactions[i].category === categoryName) {
                    count++;
                }
            }
            return count;
        };

        $scope.getCategoryPercentage = function (categoryName) {
            var totalExp = $scope.getTotalExpense();
            if (totalExp === 0) return 0;
            var catTotal = $scope.getCategoryTotal(categoryName);
            return (catTotal / totalExp) * 100;
        };

        $scope.getHighestExpenseCategory = function () {
            var maxAmt = -1;
            var maxCat = 'N/A';
            for (var i = 0; i < $scope.expenseCategories.length; i++) {
                var cat = $scope.expenseCategories[i];
                var amt = $scope.getCategoryTotal(cat);
                if (amt > maxAmt) {
                    maxAmt = amt;
                    maxCat = cat;
                }
            }
            return maxAmt > 0 ? maxCat + ' (₹' + maxAmt + ')' : 'None';
        };

        $scope.getHighestIncomeCategory = function () {
            var maxAmt = -1;
            var maxCat = 'N/A';
            for (var i = 0; i < $scope.incomeCategories.length; i++) {
                var cat = $scope.incomeCategories[i];
                var amt = 0;
                for (var j = 0; j < $scope.transactions.length; j++) {
                    if ($scope.transactions[j].category === cat && $scope.transactions[j].type === 'Income') {
                        amt += $scope.transactions[j].amount;
                    }
                }
                if (amt > maxAmt) {
                    maxAmt = amt;
                    maxCat = cat;
                }
            }
            return maxAmt > 0 ? maxCat + ' (₹' + maxAmt + ')' : 'None';
        };

    }]);