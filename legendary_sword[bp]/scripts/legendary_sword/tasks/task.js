import { world } from "@minecraft/server";
import { giveItem } from "../basic_api.js";

world.afterEvents.playerSpawn.subscribe((event)=>{
  if(!event.initialSpawn) return;
  const player=event.player;
  if(!player.hasTag("ls:claimed_task_book")){
    giveItem(player,"legendary_sword:forgotten_book",1)
    player.addTag("ls:claimed_task_book")
  }
})