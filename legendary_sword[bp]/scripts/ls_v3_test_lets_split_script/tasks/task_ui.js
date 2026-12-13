import { giveAward, checkTasks } from "./task_api.js";
import { TaskData } from "./task_data.js";
import { ActionFormData, ActionFormResponse, MessageFormData, MessageFormResponse, ModalFormData, ModalFormResponse } from "@minecraft/server-ui";
import { showImportTask } from "./task_migrate/migrate.js";
import { showMenuIndex } from "../../ls_v2_test/gameplay.js";

export function showTasksIndex(player){
  let tasksIndexPage=new ActionFormData();
  tasksIndexPage.title("%ls.text.tasksIndexTitle");
  tasksIndexPage.body("%ls.text.tasksIndex");
  tasksIndexPage.button("%ls.text.return_to_menu");
  tasksIndexPage.button("%ls.text.importTask");
  const length=TaskData.length;
  for(let i=0;i<length;i++){
    let chapterName=TaskData[i].chapter_name;
    tasksIndexPage.button(`%${chapterName}`);
  };
  tasksIndexPage.show(player).then((response)=>{
    if (response.canceled) return;
    if (response.selection==0) showMenuIndex(player)
    else if(response.selection==1) showImportTask(player)
    else{
      let chapter=TaskData[response.selection-2];
      showChapterTaskList(chapter,player);
    }
  });
}

function showChapterTaskList(chapter,player){
  let chapterTaskList=chapter.tasks;
  let chapterTaskListPage=new ActionFormData();
  chapterTaskListPage.title(`%${chapter.chapter_name}`);
  chapterTaskListPage.body(`%${chapter.chapter_introduction}`);
  const length=chapterTaskList.length;
  chapterTaskListPage.button(`%ls.text.return_to_all_chapters`)
  for(let i=0;i<length;i++){
    let taskName=chapterTaskList[i].task_name;
    const taskId=chapterTaskList[i].task_id;
    if((!chapterTaskList[i].need_unlock)||(chapterTaskList[i].need_unlock&&player.hasTag(`ls:unlocked_task.${taskId}`))){
      const isTaskFinished=player.hasTag(`ls:completed_task.${taskId}`);
      const isAwardClaimed=player.hasTag(`ls:claimed_award.${taskId}`);
      if (isTaskFinished&&isAwardClaimed) chapterTaskListPage.button({rawtext:[{translate:"ls.text.task_finished_name",with:{rawtext:[{translate:`%${taskName}`}]}}]},`textures/ui/tasks/task_${taskId}`)
      else if (isTaskFinished&&!isAwardClaimed) chapterTaskListPage.button({rawtext:[{translate:"ls.text.claim_award_name",with:{rawtext:[{translate:`%${taskName}`}]}}]},`textures/ui/tasks/task_${taskId}`)
      else chapterTaskListPage.button(`%${taskName}`,`textures/ui/tasks/task_${taskId}`)
    }
  };
  chapterTaskListPage.show(player).then((response)=>{
    if(response.canceled) return;
    if(response.selection==0){
      showTasksIndex(player)
    }
    else{
      let task=chapterTaskList[response.selection-1]
      showTask(chapter,task,player);
    }
  });
}

function showTask(chapter,task,player){
  let taskPage = new MessageFormData();
  const requirements=task.requirement;
  const award=task.award;
  const taskId=task.task_id;
  const isTaskFinished=player.hasTag(`ls:completed_task.${taskId}`);
  const isAwardClaimed=player.hasTag(`ls:claimed_award.${taskId}`);
  taskPage.title(`%${task.task_name}`)
  let taskBody={
    rawtext:[
      {translate: `${task.task_introduction}`},
      {text: "\n\n"}
    ]
  }
  if(isTaskFinished) taskBody.rawtext.push({translate: "ls.text.task_finished"})
  else{
    taskBody.rawtext.push({translate: "ls.text.task.requirements"})
    if(requirements.get_all_items){
      taskBody.rawtext.push({text: "\n"})
      taskBody.rawtext.push({translate: "ls.text.task.requirements.all_items"})
      for(let i=0;i<requirements.get_all_items.length;i++){
        taskBody.rawtext.push({translate: "ls.text.task.requirements.all_items_display",with:{rawtext:[{translate:`item.${requirements.get_all_items[i].item_id}`},{text:`${requirements.get_all_items[i].count.toString()}`}]}})
      }
    }
    if(requirements.get_any_items){
      taskBody.rawtext.push({text: "\n"})
      taskBody.rawtext.push({translate: "ls.text.task.requirements.any_items"})
      for(let i=0;i<requirements.get_any_items.length;i++){
        taskBody.rawtext.push({translate: "ls.text.task.requirements.any_items_display",with:{rawtext:[{translate:`item.${requirements.get_any_items[i].item_id}`},{text:`${requirements.get_any_items[i].count.toString()}`}]}})
      }
    }
    if(requirements.get_all_tag_items){
      taskBody.rawtext.push({text: "\n"})
      taskBody.rawtext.push({translate: "ls.text.task.requirements.all_tag_items"})
      for(let i=0;i<requirements.get_all_tag_items.length;i++){
        taskBody.rawtext.push({translate: "ls.text.task.requirements.all_tag_items_display",with:{rawtext:[{translate:`tag.${requirements.get_all_tag_items[i].tag_id}`},{text:`${requirements.get_all_tag_items[i].count.toString()}`}]}})
      }
    }
    if(requirements.get_any_tag_items){
      taskBody.rawtext.push({text: "\n"})
      taskBody.rawtext.push({translate: "ls.text.task.requirements.any_tag_items"})
      for(let i=0;i<requirements.get_any_tag_items.length;i++){
        taskBody.rawtext.push({translate: "ls.text.task.requirements.any_tag_items_display",with:{rawtext:[{translate:`tag.${requirements.get_any_tag_items[i].tag_id}`},{text:`${requirements.get_any_tag_items[i].count.toString()}`}]}})
      }
    }
  };
  if(isAwardClaimed) taskBody.rawtext.push({text: "\n"},{translate: "ls.text.award_claimed"})
  else{
    taskBody.rawtext.push({text: "\n"},{translate: "ls.text.task.award"},{text: "\n"})
    if(award.get_items){
      for(let i=0;i<award.get_items.length;i++){
        taskBody.rawtext.push({translate: "ls.text.task.award.items_display",with:{rawtext:[{translate:`item.${award.get_items[i].item_id}`},{text:`${award.get_items[i].count.toString()}`}]}})
      }
    }
    if(award.add_xp){
      taskBody.rawtext.push({translate: "ls.text.task.award.add_xp",with:{rawtext:[{text:`${award.add_xp.toString()}`}]}})
    }
  };
  taskPage.body(taskBody);
  taskPage.button1("%ls.text.ruturn_to_tasks_chapter");
  if(isTaskFinished&&isAwardClaimed){
    taskPage.button2("%ls.text.task_finished_button");
  }
  else if(isTaskFinished&&!isAwardClaimed){
    taskPage.button2("%ls.text.claim_award_button");
  }
  else taskPage.button2("%ls.text.submit_task");
  taskPage.show(player).then((response)=>{
    if (response.canceled) return;
    if(isTaskFinished&&isAwardClaimed||response.selection==0){
      showChapterTaskList(chapter,player);
    }
    else if(isTaskFinished&&!isAwardClaimed){
      giveAward(player,task);
      showChapterTaskList(chapter,player);
    }
    else{
      let event=checkTasks(task,player,true);
      if(event) showChapterTaskList(chapter,player);
    }
  })
}