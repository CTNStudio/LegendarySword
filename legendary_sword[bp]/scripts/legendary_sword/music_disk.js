import { world, system, ItemStack, CustomComponentParameters } from "@minecraft/server";
const playingRecords = new Map();

function recordKey(block){
  return `${block.dimension.id},${block.location.x},${block.location.y},${block.location.z}`
}

function playRecord(block,player,disc){
  playingRecords.set(recordKey(block),disc.sound);
  block.dimension.playSound(disc.sound, block.location);
  player.runCommand(`title @a[r=10] actionbar ${disc.display}`);
}

function stopRecord(block,player){
  const key=recordKey(block);
  const sound=playingRecords.get(key);
  playingRecords.delete(key);
  player.runCommand(`stopsound @a ${sound}`);
}

world.beforeEvents.playerInteractWithBlock.subscribe((event)=>{
  const { player, block } = event;
  if(player.isSneaking) return;
  if(block.typeId != "minecraft:jukebox") return;
  if(!playingRecords.has(recordKey(block))) return;
  system.run(()=>stopRecord(block,player));
})

world.beforeEvents.playerBreakBlock.subscribe((event)=>{
  const { player, block } = event;
  if(block.typeId != "minecraft:jukebox") return;
  if(!playingRecords.has(recordKey(block))) return;
  system.run(()=>stopRecord(block,player));
})

system.beforeEvents.startup.subscribe((event)=>{
  event.itemComponentRegistry.registerCustomComponent("legendary_sword:music_disc",{
    onUseOn(event,p){
      const { block, source, itemStack } = event;
      if(block.typeId != "minecraft:jukebox") return;
      if(source.isSneaking) return;
      const recordPlayer = block.getComponent("minecraft:record_player");
      if(recordPlayer.getRecord()?.typeId != itemStack.typeId) return;
      playRecord(block,source,p.params)
    }
  });
})