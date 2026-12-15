import { world, system, ItemStack, CustomComponentParameters } from "@minecraft/server";

export function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function giveItem(player,typeId,count){
  const inventory=player.getComponent("minecraft:inventory").container;
  let item=new ItemStack(typeId,count);
  let availableSlot=[]
  for(let i=0;i<inventory.size;i++){
    let itemInSlot=inventory.getItem(i);
    if(itemInSlot==undefined){
      availableSlot.push(i);
    }
    else if(itemInSlot.typeId==typeId&&itemInSlot.amount+count<=itemInSlot.maxAmount){
      availableSlot.push(i);
    }
  }
  if(availableSlot.length!=0){
    inventory.addItem(item);
  }
  else{
    let dimension=player.dimension;
    let location={x:player.location.x,y:player.location.y+1,z:player.location.z};
    dimension.spawnItem(item,location);
  }
}

export function giveLoot(player,loot){
  const inventory=player.getComponent("minecraft:inventory").container;
  const dimension=player.dimension;
  let availableSlot=[]
  for(let i=0;i<inventory.size;i++){
    let itemInSlot=inventory.getItem(i);
    if(itemInSlot==undefined){
      availableSlot.push(i);
    }
  }
  if(availableSlot.length!=0){
    dimension.runCommand(`loot give ${player.name} loot "${loot}"`);
  }
  else{
    let dimension=player.dimension;
    dimension.runCommand(`loot spawn ${player.location.x} ${player.location.y+1} ${player.location.z} loot "${loot}"`)
  }
}

world.afterEvents.playerInventoryItemChange.subscribe((event)=>{
  const itemStack=event.itemStack;
  const player=event.player;
  const slot=event.slot;
  if(itemStack==undefined) return;
  switch(itemStack.typeId){
    case ("legendary_sword:returning_sword_smithing_template_tecnical"):
      let getItem=new ItemStack("legendary_sword:returning_sword_smithing_template",itemStack.amount);
      player.getComponent("minecraft:inventory").container.setItem(slot,getItem);
      break;
    case ("legendary_sword:returning_sword_smithing_template"):
      let lore={
        rawtext:[
          {text: "§r§7"},{translate: `item.smithing_template.name`},
          {text: "\n\n"},{text: "§r§7"},{translate: `item.smithing_template.applies_to`},
          {text: "\n"},{text: "§r§9 "},{translate: `legendary_sword.broken_sword.name`},
          {text: "\n"},{text: "§r§7"},{translate: `item.smithing_template.ingredients`},
          {text: "\n"},{text: "§r§9 "},{translate: `item.legendary_sword.legendary_ingot`}
        ]
      }
      itemStack.setLore([lore]);
      player.getComponent("minecraft:inventory").container.setItem(slot,itemStack);
      break;
    case ("legendary_sword:hero_sword_smithing_template_tecnical"):
      let getItem2=new ItemStack("legendary_sword:hero_sword_smithing_template",itemStack.amount);
      player.getComponent("minecraft:inventory").container.setItem(slot,getItem2);
      break;
    case ("legendary_sword:hero_sword_smithing_template"):
      let lore2={
        rawtext:[
          {text: "§r§7"},{translate: `item.smithing_template.name`},
          {text: "\n\n"},{text: "§r§7"},{translate: `item.smithing_template.applies_to`},
          {text: "\n"},{text: "§r§9 "},{translate: `legendary_sword.returning_sword.name`},
          {text: "\n"},{text: "§r§7"},{translate: `item.smithing_template.ingredients`},
          {text: "\n"},{text: "§r§9 "},{translate: `item.legendary_sword.legendary_ingot`}
        ]
      }
      itemStack.setLore([lore2]);
      player.getComponent("minecraft:inventory").container.setItem(slot,itemStack);
      break;
    case ("legendary_sword:legendary_sword_smithing_template_tecnical"):
      let getItem3=new ItemStack("legendary_sword:legendary_sword_smithing_template",itemStack.amount);
      player.getComponent("minecraft:inventory").container.setItem(slot,getItem3);
      break;
    case ("legendary_sword:legendary_sword_smithing_template"):
      let lore3={
        rawtext:[
          {text: "§r§7"},{translate: `item.smithing_template.name`},
          {text: "\n\n"},{text: "§r§7"},{translate: `item.smithing_template.applies_to`},
          {text: "\n"},{text: "§r§9 "},{translate: `legendary_sword.hero_sword.name`},
          {text: "\n"},{text: "§r§7"},{translate: `item.smithing_template.ingredients`},
          {text: "\n"},{text: "§r§9 "},{translate: `item.legendary_sword.legendary_ingot`}
        ]
      }
      itemStack.setLore([lore3]);
      player.getComponent("minecraft:inventory").container.setItem(slot,itemStack);
      break;
  }
})