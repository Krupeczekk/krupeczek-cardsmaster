Config = {}

Config.StartCash = 1500
Config.NewPlayerCost = 250

Config.Players = [
    { income: 46, speed: 6, color: '#e0e0e0' },
    { income: 82, speed: 8, upgradeCost: 300, color: '#bcbcbc' },
    { income: 135, speed: 10, upgradeCost: 500, color: '#929ba5' },
    { income: 185, speed: 12, upgradeCost: 1550, color: '#64818c' },
    { income: 260, speed: 14.5, upgradeCost: 3000, color: '#539b87' },
    { income: 348, speed: 18, upgradeCost: 7000, color: '#39b85a' },
    { income: 590, speed: 20, upgradeCost: 9500, color: '#26b8b8' },
    { income: 760, speed: 15, upgradeCost: 15000, color: '#329cce' },
    { income: 990, speed: 30, upgradeCost: 22500, color: '#3289e6' },
    { income: 1200, speed: 37, upgradeCost: 30000, color: '#6555e8' },
    { income: 2920, speed: 46, upgradeCost: 75000, color: '#a34de8' },
    { income: 5150, speed: 56, upgradeCost: 250000, color: '#d64db4' },
    { income: 8500, speed: 67, upgradeCost: 1000000, color: '#e5b83b' },
    { income: 15950, speed: 79, upgradeCost: 3500000, color: '#f2a030' },
    { income: 40210, speed: 92, upgradeCost: 8000000, color: '#f27b30' },
    { income: 92030, speed: 115, upgradeCost: 18500000, color: '#f45428' },
    { income: 210000, speed: 130, upgradeCost: 40000000, color: '#ff3838' },
    { income: 480000, speed: 150, upgradeCost: 100000000, color: '#e51c35' },
    { income: 1150000, speed: 170, upgradeCost: 250000000, color: '#b51230' },
    { income: 2850000, speed: 200, upgradeCost: 500000000, color: '#800d20' },
]

Config.BoostSlots = 2
Config.CardsSlots = 50

Config.Upgrades = {
    maxLevel: 27,
    costMultiplier: 1.5,
    speed: { 
        multiplier: 1.15, 
        cost: { cash: 500 } 
    },
    cash: { 
        multiplier: 1.1, 
        cost: { cash: 900 } 
    },
}
