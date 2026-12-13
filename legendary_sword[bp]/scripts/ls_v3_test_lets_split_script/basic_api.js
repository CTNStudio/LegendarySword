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