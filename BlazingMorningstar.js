var iFileName = "Blazing Morningstar";

WeaponsList["Blazing Morningstar"] = {
name : "Blazing Morningstar",
source : ["HB", 2],
regExpSearch : /Blazing Morningstar/i,
type : "On hit, does an additional 4d6 Fire Damage.",
ability : 1,
abilitytodamage : true,
damage : [1, 8, "piercing"],
range : "Melee",
description : "On hit, does an additional 4d6 Fire Damage.",
tooltip : "On hit, does an additional 4d6 Fire Damage.",
list : "melee",
modifiers : [1,"1"],
isMagicWeapon : true,
}

MagicItemsList["Blazing Morningstar"] = {
name : "Blazing Morningstar",
source : ["HB", 2],
type : "weapon",
rarity : "artifact",
attunement : true,
weight : 14,
description : "The weapon of Ravana; Tiamat's Bane.",
}
