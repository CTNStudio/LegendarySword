import { world, system, ItemStack, CustomComponentParameters } from "@minecraft/server";
import { giveItem } from "../basic_api.js"

function checkTrinketCondition(player,condition){
  if(condition==="holding_sword"){
    if(player.getComponent("minecraft:inventory").container.getItem(player.selectedSlotIndex)?.hasTag("minecraft:is_sword")) return true;
  } 
}

system.runInterval(()=>{
  const players = world.getAllPlayers();
  let originWearingTrinketString=world.getDynamicProperty("legendary_sword:trinket_data");
  if(typeof originWearingTrinketString === 'undefined') return;
  const wearingTrinket = new Map(Object.entries(JSON.parse(originWearingTrinketString)));
  for (const player of players) {
    if(!wearingTrinket.has(player.name)) continue;
    const params = wearingTrinket.get(player.name);
    for(let i=0;i<params.length;i++){
      let doGiveEffect;
      const effect = params[i];
      if(!params[i].condition) doGiveEffect=true;
      else if(checkTrinketCondition(player,params[i].condition)) doGiveEffect=true;
      else doGiveEffect=false;
      if(doGiveEffect){
        if(player.getEffect(effect.id)?.duration>=40){
          let amplifier=player.getEffect(effect.id)?.amplifier+1;
          let rewardExp=amplifier*(Math.floor(Math.floor(player.getEffect(effect.id).duration/20)/2));
          player.addExperience(rewardExp);
          player.sendMessage({rawtext:[{translate:"ls.text.trinket_effect_exp",with:{rawtext:[{text:`${player.getEffect(effect.id).displayName}`},{text:`${rewardExp}`}]}}]});
          player.removeEffect(effect.id);
        }
        player.addEffect(effect.id,10,{amplifier: effect.amplifier,showParticles: false});
      }
    }
  }
})

world.afterEvents.entitySpawn.subscribe((event)=>{
  const entity=event.entity;
  if(entity.typeId.includes("arrow")){
    const rotation=entity.getRotation();
    const velocity=entity.getVelocity();
    const projectile=entity.getComponent("minecraft:projectile");
    const shooter=projectile.owner;
    if(shooter?.getDynamicProperty("legendary_sword:trinket")=="legendary_sword:tripling_quiver"){
      const inventory=shooter.getComponent("minecraft:inventory").container;
      let ArrowCount=0;
      let ArrowSlot=[];
      for(let i=0;i<inventory.size;i++){
        let itemInSlot=inventory.getItem(i);
        if(itemInSlot!==undefined&&itemInSlot.typeId==entity.typeId) {
          ArrowCount+=itemInSlot.amount;
          ArrowSlot.push(i);
        }
      }
      if(ArrowCount>=2){
        let GoalAmount=2;
        for(let i=0;i<ArrowSlot.length;i++){
          if(GoalAmount==0) break;
          if(inventory.getItem(ArrowSlot[i]).amount>GoalAmount){
            inventory.setItem(ArrowSlot[i],new ItemStack(entity.typeId,inventory.getItem(ArrowSlot[i]).amount-2));
            GoalAmount=0;
          }
          else if(inventory.getItem(ArrowSlot[i]).amount==GoalAmount){
            inventory.setItem(ArrowSlot[i],undefined);
            GoalAmount=0;
          }
          else{
            GoalAmount-=inventory.getItem(ArrowSlot[i]).amount;
            inventory.setItem(ArrowSlot[i],undefined);
          }
        }
        const dimension=entity.dimension;
        const location=entity.location;
        let entity1=dimension.spawnEntity(entity.typeId,location,{initialPersistence: true});
        let entity2=dimension.spawnEntity(entity.typeId,location,{initialPersistence: true});
        entity1.setRotation({x: rotation.x,y: rotation.y+26.57});
        entity2.setRotation({x: rotation.x,y: rotation.y-26.57});
        entity1.getComponent("minecraft:projectile").shoot({x: 0.8944*velocity.x+0.4472*velocity.z,y: velocity.y,z: 0.8944*velocity.z-0.4472*velocity.x});
        entity2.getComponent("minecraft:projectile").shoot({x: 0.8944*velocity.x-0.4472*velocity.z,y: velocity.y,z: 0.8944*velocity.z+0.4472*velocity.x});
      }
      else shooter.sendMessage("%ls.text.trinket_effects.tripling_quiver.no_enough_arrows")
    }
  }
})

world.afterEvents.entityDie.subscribe((event)=>{
  const entity=event.deadEntity;
  if(!entity.typeId=="minecraft:player") return;
  if(world.gameRules.keepInventory) return;
  if(entity.getDynamicProperty("legendary_sword:trinket")==undefined) return;
  const item=new ItemStack(entity.getDynamicProperty("legendary_sword:trinket"),1);
  let originWearingTrinketString=world.getDynamicProperty("legendary_sword:trinket_data");
  if(typeof originWearingTrinketString === 'undefined') return;
  const wearingTrinket = new Map(Object.entries(JSON.parse(originWearingTrinketString)));
  wearingTrinket.delete(entity.name);
  world.setDynamicProperty("legendary_sword:trinket_data", JSON.stringify(Object.fromEntries(wearingTrinket)));
  let dimension=entity.dimension;
  let location=entity.location;
  dimension.spawnItem(item,location); 
  entity.setDynamicProperty("legendary_sword:trinket");
})

system.beforeEvents.startup.subscribe((event)=>{
  event.itemComponentRegistry.registerCustomComponent("legendary_sword:trinket",{
    onUse(event,p){
      const { source, itemStack } = event;
      const player=source;
      const trinket = player.getDynamicProperty("legendary_sword:trinket");
      let originWearingTrinketString=world.getDynamicProperty("legendary_sword:trinket_data");
      let wearingTrinket;
      if(typeof originWearingTrinketString === 'undefined'){
        wearingTrinket = new Map();
      }
      else{
        wearingTrinket = new Map(Object.entries(JSON.parse(originWearingTrinketString)));
      };
      if(trinket!=undefined){
        giveItem(player,trinket,1);
        const params = wearingTrinket.get(player.name);
        for(let i=0;i<params.length;i++){
          player.removeEffect(params[i].id)
        }
      }
      wearingTrinket.set(player.name,p.params);
      let obj = Object.fromEntries(wearingTrinket);
      const wearingTrinketString = JSON.stringify(obj);
      world.setDynamicProperty("legendary_sword:trinket_data",wearingTrinketString);
      player.setDynamicProperty("legendary_sword:trinket",itemStack.typeId);
      player.getComponent("minecraft:equippable").setEquipment("Mainhand");
      player.onScreenDisplay.setActionBar({rawtext:[{translate:"ls.text.trinket_equipped",with:{rawtext:[{translate:`item.${itemStack.typeId}`}]}}]})
    }
  })
})