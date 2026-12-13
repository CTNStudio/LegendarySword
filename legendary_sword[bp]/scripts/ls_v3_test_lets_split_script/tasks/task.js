import { world, system, ItemStack, CustomComponentParameters } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe((event)=>{
  if(!event.initialSpawn) return;
  const player=event.player;
  if(!player.hasTag("ls:claimed_task_book")){
    giveItem(player,"legendary_sword:forgotten_book",1)
    player.addTag("ls:claimed_task_book")
  }
})