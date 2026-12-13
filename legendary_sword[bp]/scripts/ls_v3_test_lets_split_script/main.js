import { world, system, ItemStack, CustomComponentParameters } from "@minecraft/server";
import { ActionFormData, ActionFormResponse, MessageFormData, MessageFormResponse, ModalFormData, ModalFormResponse } from "@minecraft/server-ui";
import { randomInteger, giveItem, giveLoot } from "./basic_api.js"
import { showTasksIndex } from "./tasks/task_ui.js"
import "./tasks/task.js"