class RestaurantGame {
    constructor() {
        this.restaurantName = '';
        this.cuisineType = '';
        this.money = 0;
        this.day = 1;
        this.reputation = 50;
        this.satisfaction = 50;
        
        // Staff
        this.chefs = 0;
        this.servers = 0;
        this.managers = 0;
        
        // Menu
        this.menu = [];
        
        // Upgrades
        this.upgrades = [
            { id: 'kitchen', name: '🔪 Upgraded Kitchen', cost: 5000, owned: false, benefit: 'Increases food quality by 15%' },
            { id: 'ambiance', name: '💡 Better Ambiance', cost: 3000, owned: false, benefit: 'Increases satisfaction by 10%' },
            { id: 'delivery', name: '🚚 Delivery Service', cost: 2000, owned: false, benefit: 'Unlocks delivery orders' },
            { id: 'online', name: '📱 Online Ordering', cost: 1500, owned: false, benefit: 'Increases orders by 20%' },
            { id: 'loyalty', name: '⭐ Loyalty Program', cost: 2500, owned: false, benefit: 'Repeat customers increase by 30%' },
        ];
        
        // Statistics
        this.totalRevenue = 0;
        this.totalExpenses = 0;
        this.todayRevenue = 0;
        this.todayExpenses = 0;
        this.todayProfit = 0;
        this.customersServed = 0;
        this.totalCustomersServed = 0;
        
        // Events
        this.recentEvents = [];
        
        // Tips
        this.tips = [
            "Hire enough staff to handle customer demand!",
            "Food quality affects customer satisfaction and prices you can charge.",
            "Balance pricing: too high loses customers, too low loses profit!",
            "Marketing helps attract new customers to your restaurant.",
            "Reinvest profits into upgrades to grow your business.",
            "Happy customers = good reputation = more business!",
            "Keep an eye on your daily expenses and revenue balance.",
            "Special events can boost reputation significantly!",
            "Staff morale affects service quality and customer experience.",
            "Food costs are typically 28-35% of revenue in real restaurants."
        ];
    }
    
    startGame() {
        this.restaurantName = document.getElementById('restaurantName').value || 'My Restaurant';
        this.cuisineType = document.getElementById('cuisineType').value;
        this.money = parseInt(document.getElementById('initialCapital').value);
        
        document.getElementById('startScreen').classList.remove('active');
        document.getElementById('gameScreen').classList.add('active');
        
        this.updateDisplay();
        this.initializeMenu();
        this.showTip();
    }
    
    initializeMenu() {
        const defaultMenus = {
            italian: [
                { name: 'Spaghetti Carbonara', price: 14, cost: 5 },
                { name: 'Margherita Pizza', price: 16, cost: 6 },
                { name: 'Risotto', price: 18, cost: 7 }
            ],
            asian: [
                { name: 'Pad Thai', price: 13, cost: 5 },
                { name: 'Sushi Roll', price: 18, cost: 7 },
                { name: 'Ramen', price: 12, cost: 4 }
            ],
            burger: [
                { name: 'Classic Burger', price: 10, cost: 4 },
                { name: 'Premium Burger', price: 15, cost: 6 },
                { name: 'Fries', price: 5, cost: 2 }
            ],
            mexican: [
                { name: 'Tacos', price: 11, cost: 4 },
                { name: 'Enchiladas', price: 14, cost: 5 },
                { name: 'Quesadilla', price: 10, cost: 3 }
            ],
            seafood: [
                { name: 'Fish & Chips', price: 16, cost: 8 },
                { name: 'Grilled Salmon', price: 22, cost: 10 },
                { name: 'Shrimp Scampi', price: 18, cost: 8 }
            ],
            steakhouse: [
                { name: 'Ribeye Steak', price: 28, cost: 12 },
                { name: 'NY Strip', price: 26, cost: 11 },
                { name: 'Filet Mignon', price: 32, cost: 14 }
            ]
        };
        
        this.menu = defaultMenus[this.cuisineType] || defaultMenus.italian;
        this.displayMenu();
    }
    
    displayMenu() {
        const menuList = document.getElementById('menuList');
        menuList.innerHTML = '';
        
        this.menu.forEach((dish, index) => {
            const div = document.createElement('div');
            div.className = 'menu-item';
            div.innerHTML = `
                <div class="menu-item-info">
                    <div class="menu-item-name">${dish.name}</div>
                    <div class="menu-item-price">$${dish.price} (Cost: $${dish.cost})</div>
                    <div class="menu-item-popularity">Profit Margin: ${Math.round((dish.price - dish.cost) / dish.price * 100)}%</div>
                </div>
                <button onclick="game.removeDish(${index})" class="btn btn-small">Remove</button>
            `;
            menuList.appendChild(div);
        });
    }
    
    addDish() {
        const dishName = document.getElementById('dishName').value;
        const dishPrice = parseInt(document.getElementById('dishPrice').value);
        
        if (!dishName || !dishPrice) {
            alert('Please enter a dish name and price');
            return;
        }
        
        if (this.money < 500) {
            alert('Need $500 to add a new dish to menu');
            return;
        }
        
        const cost = Math.max(3, Math.floor(dishPrice * 0.6));
        this.menu.push({ name: dishName, price: dishPrice, cost: cost });
        this.money -= 500;
        
        document.getElementById('dishName').value = '';
        document.getElementById('dishPrice').value = '15';
        
        this.displayMenu();
        this.updateDisplay();
    }
    
    removeDish(index) {
        this.menu.splice(index, 1);
        this.displayMenu();
    }
    
    hireStaff(type, change) {
        const costs = { chef: 800, server: 400, manager: 600 };
        const counts = { chef: this.chefs, server: this.servers, manager: this.managers };
        
        let newCount = counts[type] + change;
        
        if (newCount < 0) newCount = 0;
        
        if (change > 0 && this.money < costs[type] * change) {
            alert('Not enough money to hire staff');
            return;
        }
        
        if (type === 'chef') this.chefs = newCount;
        if (type === 'server') this.servers = newCount;
        if (type === 'manager') this.managers = newCount;
        
        this.money -= costs[type] * change;
        this.updateStaffDisplay();
        this.updateDisplay();
    }
    
    updateStaffDisplay() {
        document.getElementById('chefCount').textContent = this.chefs;
        document.getElementById('serverCount').textContent = this.servers;
        document.getElementById('managerCount').textContent = this.managers;
        
        document.getElementById('chefCost').textContent = (800 * this.chefs);
        document.getElementById('serverCost').textContent = (400 * this.servers);
        document.getElementById('managerCost').textContent = (600 * this.managers);
    }
    
    switchTab(tabName) {
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
        
        document.getElementById(tabName + 'Tab').classList.add('active');
        event.target.classList.add('active');
    }
    
    simulateDay() {
        this.todayRevenue = 0;
        this.todayExpenses = 0;
        this.customersServed = 0;
        
        // Calculate base customers
        let baseCustomers = 50 + (this.reputation * 0.5) - (this.servers * 2);
        baseCustomers = Math.max(10, Math.floor(baseCustomers));
        
        // Apply price multiplier
        const priceMultiplier = parseFloat(document.getElementById('priceMultiplier').value);
        if (priceMultiplier < 1) {
            baseCustomers = Math.floor(baseCustomers * (1 + (1 - priceMultiplier)));
        } else if (priceMultiplier > 1) {
            baseCustomers = Math.floor(baseCustomers * (1 - (priceMultiplier - 1) * 0.3));
        }
        
        // Marketing effect
        const marketingSpend = parseInt(document.getElementById('marketingSpend').value);
        baseCustomers = Math.floor(baseCustomers * (1 + marketingSpend / 1000));
        this.todayExpenses += marketingSpend;
        
        // Generate revenue from customers
        for (let i = 0; i < baseCustomers; i++) {
            if (this.menu.length > 0) {
                const dish = this.menu[Math.floor(Math.random() * this.menu.length)];
                const itemPrice = dish.price * priceMultiplier;
                const itemCost = dish.cost;
                
                this.todayRevenue += itemPrice;
                this.todayExpenses += itemCost;
                this.customersServed++;
            }
        }
        
        // Staff costs
        this.todayExpenses += (this.chefs * 800) + (this.servers * 400) + (this.managers * 600);
        
        // Rent (fixed daily cost)
        this.todayExpenses += 200;
        
        // Food quality focus
        const foodQuality = document.getElementById('foodQuality').value;
        if (foodQuality === 'high') {
            this.todayExpenses += 150;
            this.satisfaction = Math.min(100, this.satisfaction + 3);
        } else if (foodQuality === 'premium') {
            this.todayExpenses += 400;
            this.satisfaction = Math.min(100, this.satisfaction + 8);
        } else {
            this.satisfaction = Math.max(20, this.satisfaction - 1);
        }
        
        this.todayProfit = this.todayRevenue - this.todayExpenses;
        this.money += this.todayProfit;
        
        // Update totals
        this.totalRevenue += this.todayRevenue;
        this.totalExpenses += this.todayExpenses;
        this.totalCustomersServed += this.customersServed;
        
        // Reputation changes
        if (this.customersServed > 70) {
            this.reputation = Math.min(100, this.reputation + 2);
        } else if (this.customersServed < 20) {
            this.reputation = Math.max(0, this.reputation - 2);
        }
        
        this.satisfaction = Math.max(0, Math.min(100, this.satisfaction));
        
        // Random events
        this.checkRandomEvents();
        
        // Upgrades
        this.displayUpgrades();
        
        // Update display
        this.day++;
        this.updateDisplay();
        this.generateDailyReport();
        
        // Check game over
        this.checkGameOver();
    }
    
    checkRandomEvents() {
        const eventChance = Math.random();
        const events = [
            { chance: 0.05, text: '😍 Food critic visited! +10 reputation', type: 'positive', effect: () => { this.reputation += 10; } },
            { chance: 0.10, text: '🎉 Special rush hour! +30% revenue today', type: 'positive', effect: () => { this.todayRevenue *= 1.3; } },
            { chance: 0.08, text: '⚠️ Equipment breakdown! -$500 repair cost', type: 'negative', effect: () => { this.money -= 500; } },
            { chance: 0.06, text: '🚨 Bad review online! -5 reputation', type: 'negative', effect: () => { this.reputation -= 5; } },
            { chance: 0.04, text: '🏆 Won Best Restaurant award! +15 reputation', type: 'positive', effect: () => { this.reputation += 15; } },
        ];
        
        let cumulative = 0;
        for (let event of events) {
            cumulative += event.chance;
            if (eventChance < cumulative) {
                this.recentEvents.unshift({ text: event.text, type: event.type });
                event.effect();
                if (this.recentEvents.length > 5) this.recentEvents.pop();
                break;
            }
        }
    }
    
    generateDailyReport() {
        const report = document.getElementById('dailyReport');
        report.innerHTML = `
            <div class="event">📊 Day ${this.day} Results:</div>
            <div class="event positive">👥 Customers Served: ${this.customersServed}</div>
            <div class="event positive">📈 Daily Revenue: $${Math.round(this.todayRevenue)}</div>
            <div class="event negative">📉 Daily Expenses: $${Math.round(this.todayExpenses)}</div>
            <div class="event profit">💰 Daily Profit: $${Math.round(this.todayProfit)}</div>
        `;
        
        if (this.recentEvents.length > 0) {
            report.innerHTML += '<div class="event" style="margin-top: 10px; border-left-color: #ff9800;">🎲 Today\'s Events:</div>';
            this.recentEvents.forEach(evt => {
                report.innerHTML += `<div class="event ${evt.type}">${evt.text}</div>`;
            });
        }
    }
    
    displayUpgrades() {
        const upgradesList = document.getElementById('upgradesList');
        upgradesList.innerHTML = '';
        
        this.upgrades.forEach((upgrade, index) => {
            const div = document.createElement('div');
            div.className = 'upgrade-item' + (upgrade.owned ? ' purchased' : upgrade.cost > this.money ? ' locked' : '');
            
            let statusText = 'Owned ✓';
            let btnHTML = '';
            
            if (!upgrade.owned) {
                statusText = upgrade.cost > this.money ? 'Too Expensive' : `$${upgrade.cost}`;
                if (upgrade.cost <= this.money) {
                    btnHTML = `<button onclick="game.buyUpgrade(${index})" class="btn btn-small">Buy</button>`;
                }
            }
            
            div.innerHTML = `
                <div class="upgrade-info">
                    <div class="upgrade-name">${upgrade.name}</div>
                    <div class="upgrade-cost">${upgrade.benefit}</div>
                </div>
                <div class="upgrade-status">${statusText}</div>
                ${btnHTML}
            `;
            upgradesList.appendChild(div);
        });
    }
    
    buyUpgrade(index) {
        const upgrade = this.upgrades[index];
        if (upgrade.owned) {
            alert('Already owned!');
            return;
        }
        if (this.money < upgrade.cost) {
            alert('Not enough money!');
            return;
        }
        
        upgrade.owned = true;
        this.money -= upgrade.cost;
        
        // Apply upgrade benefits
        if (upgrade.id === 'kitchen') this.satisfaction += 15;
        if (upgrade.id === 'ambiance') this.satisfaction += 10;
        if (upgrade.id === 'online') this.customersServed *= 1.2;
        if (upgrade.id === 'loyalty') this.reputation += 10;
        
        this.displayUpgrades();
        this.updateDisplay();
    }
    
    checkGameOver() {
        if (this.money < 0) {
            this.endGame('BANKRUPTCY', 'You ran out of money!');
        } else if (this.reputation < 0) {
            this.endGame('REPUTATION RUINED', 'Your restaurant reputation is destroyed!');
        }
    }
    
    fastForward() {
        for (let i = 0; i < 7; i++) {
            this.simulateDay();
        }
    }
    
    showStats() {
        const stats = `
📊 RESTAURANT STATISTICS

Restaurant: ${this.restaurantName}
Cuisine: ${this.cuisineType.toUpperCase()}
Days Operated: ${this.day}

💰 FINANCES:
Total Revenue: $${Math.round(this.totalRevenue)}
Total Expenses: $${Math.round(this.totalExpenses)}
Current Balance: $${Math.round(this.money)}

👥 CUSTOMERS:
Total Served: ${this.totalCustomersServed}
Average per Day: ${Math.round(this.totalCustomersServed / this.day)}

⭐ REPUTATION: ${this.reputation}/100
😊 SATISFACTION: ${this.satisfaction}/100
        `;
        alert(stats);
    }
    
    endGame(title, message) {
        document.getElementById('gameScreen').classList.remove('active');
        document.getElementById('gameOverScreen').classList.add('active');
        document.getElementById('gameOverTitle').textContent = title;
        
        const stats = document.getElementById('gameOverStats');
        stats.innerHTML = `
            <div class="stat-line">
                <span class="stat-label">Restaurant Name:</span>
                <span class="stat-value">${this.restaurantName}</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Days Operated:</span>
                <span class="stat-value">${this.day}</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Final Balance:</span>
                <span class="stat-value">$${Math.round(this.money)}</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Total Revenue:</span>
                <span class="stat-value">$${Math.round(this.totalRevenue)}</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Total Customers:</span>
                <span class="stat-value">${this.totalCustomersServed}</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Final Reputation:</span>
                <span class="stat-value">${this.reputation}/100</span>
            </div>
            <div class="stat-line">
                <span class="stat-label">Message:</span>
                <span class="stat-value">${message}</span>
            </div>
        `;
    }
    
    resetGame() {
        if (confirm('Are you sure you want to reset? This will lose all progress!')) {
            game = new RestaurantGame();
            document.getElementById('gameScreen').classList.remove('active');
            document.getElementById('gameOverScreen').classList.remove('active');
            document.getElementById('startScreen').classList.add('active');
        }
    }
    
    returnToStart() {
        this.resetGame();
    }
    
    updateDisplay() {
        document.getElementById('restaurantNameDisplay').textContent = this.restaurantName;
        document.getElementById('dayDisplay').textContent = `Day ${this.day}`;
        document.getElementById('moneyDisplay').textContent = Math.round(this.money);
        document.getElementById('reputationDisplay').textContent = Math.round(this.reputation);
        document.getElementById('satisfactionDisplay').textContent = Math.round(this.satisfaction);
        
        document.getElementById('revenueToday').textContent = Math.round(this.todayRevenue);
        document.getElementById('expensesToday').textContent = Math.round(this.todayExpenses);
        document.getElementById('profitToday').textContent = Math.round(this.todayProfit);
        document.getElementById('totalBalance').textContent = Math.round(this.money);
        
        this.updateStaffDisplay();
    }
    
    showTip() {
        const tip = this.tips[Math.floor(Math.random() * this.tips.length)];
        document.getElementById('tipText').textContent = tip;
    }
}

// Initialize game
let game = new RestaurantGame();

// Update capital display
document.getElementById('initialCapital').addEventListener('input', function() {
    document.getElementById('capitalDisplay').textContent = this.value;
});
