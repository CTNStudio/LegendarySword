export const TaskData = [
{
  chapter_id: 1,
  chapter_name: "ls.text.task_group.minecraft",
  chapter_introduction: "ls.text.task_group_introduction.minecraft",
  tasks:[
    {
      task_id: 1,
      task_name: "ls.text.task.crafting_table",
      task_introduction: "ls.text.task_introduction.crafting_table",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:crafting_table",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:bread",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 4
        }],
        add_xp: 10
      }
    },
    {
      task_id: 2,
      task_name: "ls.text.task.torch",
      task_introduction: "ls.text.task_introduction.torch",
      need_unlock: false,
      requirement: {
        get_any_items:[{
          item_id: "minecraft:torch",
          count: 4
        },
        {
          item_id: "minecraft:soul_torch",
          count: 1
        },
        {
          item_id: "minecraft:copper_torch",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:torch",
          count: 6
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 3
        }],
        add_xp: 10
      }
    },
    {
      task_id: 3,
      task_name: "ls.text.task.stone_pickaxe",
      task_introduction: "ls.text.task_introduction.stone_pickaxe",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:stone_pickaxe",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:torch",
          count: 8
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 3
        }],
        add_xp: 10
      }
    },
    {
      task_id: 4,
      task_name: "ls.text.task.iron_pickaxe",
      task_introduction: "ls.text.task_introduction.iron_pickaxe",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:iron_pickaxe",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:coal",
          count: 6
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 5
        }],
        add_xp: 15
      }
    },
    {
      task_id: 5,
      task_name: "ls.text.task.water_bucket",
      task_introduction: "ls.text.task_introduction.water_bucket",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:water_bucket",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:bread",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 2
        }],
        add_xp: 10
      }
    },
    {
      task_id: 6,
      task_name: "ls.text.task.diamond",
      task_introduction: "ls.text.task_introduction.diamond",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:diamond",
          count: 2
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:diamond",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 5
        }],
        add_xp: 25
      }
    },
    {
      task_id: 7,
      task_name: "ls.text.task.legendary_nugget",
      task_introduction: "ls.text.task_introduction.legendary_nugget",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "legendary_sword:legendary_nugget",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:iron_ingot",
          count: 5
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 8
        }],
        add_xp: 30
      }
    }
  ]
},
{
  chapter_id: 2,
  chapter_name: "ls.text.task_group.explore",
  chapter_introduction: "ls.text.task_group_introduction.explore",
  tasks:[
   {
      task_id: 8,
      task_name: "ls.text.task.obsidian",
      task_introduction: "ls.text.task_introduction.obsidian",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:obsidian",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:iron_ingot",
          count: 4
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 4
        }],
        add_xp: 25
      }
    },
    {
      task_id: 9,
      task_name: "ls.text.task.coin",
      task_introduction: "ls.text.task_introduction.coin",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:emerald",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 15
        }]
      },
      award: {
        get_items:[
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 5
        }],
        add_xp: 20,
        give_tag: "ls:unlocked_task.10"
      }
    },
    {
      task_id: 14,
      task_name: "ls.text.task.trinkets",
      task_introduction: "ls.text.task_introduction.trinkets",
      need_unlock: false,
      requirement: {
        get_all_tag_items:[{
          tag_id: "legendary_sword:trinket",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "legendary_sword:hopeful_coin",
          count: 6
        },
        {
          item_id: "legendary_sword:legendary_nugget",
          count: 2
        }],
        add_xp: 25
      }
    }
  ]
},
{
  chapter_id: 4,
  chapter_name: "ls.text.task_group.science_and_magic",
  chapter_introduction: "ls.text.task_group_introduction.science_and_magic",
  tasks:[
    {
      task_id: 11,
      task_name: "ls.text.task.redstone",
      task_introduction: "ls.text.task_introduction.redstone",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:redstone",
          count: 5
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:bread",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 3
        }],
        add_xp: 15
      }
    },
    {
      task_id: 12,
      task_name: "ls.text.task.redstone_chip",
      task_introduction: "ls.text.task_introduction.redstone_chip",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "legendary_sword:redstone_chip",
          count: 1
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:bread",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 3
        }],
        add_xp: 15
      }
    },
    {
      task_id: 13,
      task_name: "ls.text.task.lapis_lazuli",
      task_introduction: "ls.text.task_introduction.lapis_lazuli",
      need_unlock: false,
      requirement: {
        get_all_items:[{
          item_id: "minecraft:lapis_lazuli",
          count: 10
        }]
      },
      award: {
        get_items:[{
          item_id: "minecraft:bread",
          count: 3
        },
        {
          item_id: "legendary_sword:hopeful_coin",
          count: 3
        }],
        add_xp: 15
      }
    }
  ]
},
{
  chapter_id: 3,
  chapter_name: "ls.text.task_group.easter_egg",
  chapter_introduction: "ls.text.task_group_introduction.easter_egg",
  tasks:[
    {
      task_id: 10,
      task_name: "ls.text.task.lucky7",
      task_introduction: "ls.text.task_introduction.lucky7",
      need_unlock: true,
      requirement: {
        get_all_items:[{
          item_id: "legendary_sword:hopeful_coin",
          count: 777
        }]
      },
      award: {
        get_items:[{
          item_id: "legendary_sword:developers_doll_lootbag",
          count: 1
        }],
        add_xp: 100
      }
    }
  ]
}]