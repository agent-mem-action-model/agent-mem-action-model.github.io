window.AGENTMEM_RESULTS = {
  "note": "Transcribed from figure_comparison_selection.json used by the manuscript results figure. Aggregate labels preserve reported totals; stacked widths use task-weighted raw group rates. Historical source protocols differ.",
  "panels": [
    {
      "id": "robomme",
      "title": "RoboMME",
      "groups": [
        "Counting",
        "Permanence",
        "Reference",
        "Imitation"
      ],
      "counts": [
        4,
        4,
        4,
        4
      ],
      "photos": [
        {
          "src": "assets/current/benchmark-tasks/robomme_BinFill.png",
          "label": "Bin Fill",
          "source": "https://robomme.github.io/video/BinFill.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robomme_ButtonUnmaskSwap.png",
          "label": "Button Unmask Swap",
          "source": "https://robomme.github.io/video/ButtonUnmaskSwap.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robomme_VideoPlaceOrder.png",
          "label": "Video Place Order",
          "source": "https://robomme.github.io/video/VideoPlaceOrder.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robomme_MoveCube.png",
          "label": "Move Cube",
          "source": "https://robomme.github.io/video/MoveCube.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robomme_InsertPeg.png",
          "label": "Insert Peg",
          "source": "https://robomme.github.io/video/InsertPeg.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robomme_PatternLock.png",
          "label": "Pattern Lock",
          "source": "https://robomme.github.io/video/DrawPattern.mp4"
        }
      ],
      "rows": [
        {
          "name": "Embodied-Astra",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 92.125,
              "groups": [
                87.5,
                97,
                99,
                85
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "SimpleMemVLA",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 88.25,
              "groups": [
                91.5,
                96,
                82.5,
                83
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "AgentMem (ours)",
          "ours": true,
          "metrics": [
            {
              "label": "SR",
              "total": 70.125,
              "groups": [
                80,
                80.5,
                70.5,
                49.5
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "PonderPounce",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 60.833125,
              "groups": [
                74.6675,
                62.8325,
                72.16499999999999,
                33.6675
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "T2Mem",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 56.83375,
              "groups": [
                78.1675,
                49.165,
                38.667500000000004,
                61.335
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "FrameSamp+Modul",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 44.51,
              "groups": [
                65.22,
                25.11,
                36.33,
                51.39
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "MemER",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 42.38,
              "groups": [
                48.8325,
                53.165,
                38,
                29.5025
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "EventVLA",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 32.1,
              "groups": null
            }
          ],
          "tenTask": null
        },
        {
          "name": "TTT+Expert",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 22.35,
              "groups": [
                36,
                22.95,
                19.67,
                10.78
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "SAM2Act+",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 21.37,
              "groups": [
                35.3325,
                26,
                16.8325,
                7.3325
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "π₀.5",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 17.93,
              "groups": [
                28.78,
                17,
                17.165,
                8.78
              ]
            }
          ],
          "tenTask": null
        }
      ]
    },
    {
      "id": "rmbench",
      "title": "RMBench",
      "groups": [
        "M(1)",
        "M(n)"
      ],
      "counts": [
        5,
        4
      ],
      "photos": [
        {
          "src": "assets/current/benchmark-tasks/rmbench_observe_and_pickup.png",
          "label": "Observe / pick",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        },
        {
          "src": "assets/current/benchmark-tasks/rmbench_swap_T.png",
          "label": "Swap T",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        },
        {
          "src": "assets/current/benchmark-tasks/rmbench_battery_try.png",
          "label": "Battery try",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        },
        {
          "src": "assets/current/benchmark-tasks/rmbench_blocks_ranking_try.png",
          "label": "Rank blocks",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        },
        {
          "src": "assets/current/benchmark-tasks/rmbench_cover_blocks.png",
          "label": "Cover blocks",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        },
        {
          "src": "assets/current/benchmark-tasks/rmbench_press_button.png",
          "label": "Press button",
          "source": "https://rmbench.github.io/images/rmbench_tasks.jpg"
        }
      ],
      "rows": [
        {
          "name": "SimpleMemVLA",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 94,
              "groups": [
                91.6,
                97
              ]
            }
          ],
          "tenTask": 94.6
        },
        {
          "name": "EventVLA (VA)",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 67.8,
              "groups": [
                79,
                54
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "AgentMem (ours)",
          "ours": true,
          "metrics": [
            {
              "label": "SR",
              "total": 62.33,
              "groups": [
                68,
                55.25
              ]
            }
          ],
          "tenTask": 62.7
        },
        {
          "name": "Mem4Act",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 61,
              "groups": [
                76.8,
                41.25
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "Mem-0",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 42,
              "groups": [
                52.8,
                28.5
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "MemoryVLA (Qwen)",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 41.7,
              "groups": [
                44.2,
                38.75
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "MemoryVLA (OpenVLA)",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 19.4,
              "groups": [
                19.6,
                19.25
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "π₀.5",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 10.4,
              "groups": [
                14.4,
                5.5
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "MemER",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 8.7,
              "groups": [
                9,
                8.25
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "ACT",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 5.9,
              "groups": [
                6.8,
                4.75
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "Diffusion Policy",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 5.8,
              "groups": [
                6.4,
                5
              ]
            }
          ],
          "tenTask": null
        }
      ]
    },
    {
      "id": "libero_mem",
      "title": "LIBERO-Mem",
      "groups": [
        "OM only",
        "OM+OS",
        "OM+OR",
        "OM+OO"
      ],
      "counts": [
        2,
        4,
        2,
        2
      ],
      "photos": [
        {
          "src": "assets/current/benchmark-tasks/libero_mem_T1.png",
          "label": "T1: Bowl return (1x)",
          "source": "https://libero-mem.github.io/static/videos/T1%20-%20pick%20up%20the%20bowl%20and%20place%20it%20back%20on%20the%20plate.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/libero_mem_T4.png",
          "label": "T4: Bottle return (3x)",
          "source": "https://libero-mem.github.io/static/videos/T4%20-%20pick%20up%20the%20bottle%20and%20put%20it%20down%20the%20plate%203%20times.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/libero_mem_T8.png",
          "label": "T8: Rotate three bowls",
          "source": "https://libero-mem.github.io/static/videos/T8%20-%20rotate%20the%203%20bowls%20on%20their%20plates%20from%20left%20to%20right%20using%20the%20empty%20plate.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/libero_mem_T10.png",
          "label": "T10: Move empty basket",
          "source": "https://libero-mem.github.io/static/videos/T10%20-%20put%20the%20cream%20cheese%20in%20the%20nearest%20basket%20and%20place%20the%20empty%20basket%20in%20the%20center.mp4"
        }
      ],
      "rows": [
        {
          "name": "SmoLSTM",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 77.5,
              "groups": [
                98,
                94,
                8,
                95
              ],
              "weighted_group_total": 77.8
            },
            {
              "label": "Completion",
              "total": 85.1,
              "groups": null
            }
          ]
        },
        {
          "name": "AgentMem (ours)",
          "ours": true,
          "metrics": [
            {
              "label": "SR",
              "total": 54.1,
              "groups": [
                78,
                24.25,
                60.5,
                83.5
              ],
              "weighted_group_total": 54.1
            },
            {
              "label": "Completion",
              "total": 77.07,
              "groups": [
                80.5,
                66.6075,
                80.375,
                91.25
              ],
              "weighted_group_total": 77.06800000000001
            }
          ]
        },
        {
          "name": "TRP",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": null,
              "groups": null
            },
            {
              "label": "Completion",
              "total": 59.7,
              "groups": null
            }
          ]
        },
        {
          "name": "MemoryVAM",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 42.5,
              "groups": [
                75,
                33.75,
                15,
                55
              ],
              "weighted_group_total": 42.5
            },
            {
              "label": "Completion",
              "total": null,
              "groups": null
            }
          ]
        },
        {
          "name": "SlotSSM [oracle SG]",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 0,
              "groups": [
                0,
                0,
                0,
                0
              ],
              "weighted_group_total": 0
            },
            {
              "label": "Completion",
              "total": 14.8,
              "groups": [
                25,
                11.899999999999999,
                0,
                25
              ],
              "weighted_group_total": 14.76
            }
          ]
        },
        {
          "name": "SlotVLA (8 frames)",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 0,
              "groups": [
                0,
                0,
                0,
                0
              ],
              "weighted_group_total": 0
            },
            {
              "label": "Completion",
              "total": 5,
              "groups": [
                25,
                0,
                0,
                0
              ],
              "weighted_group_total": 5
            }
          ]
        },
        {
          "name": "π₀",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 0,
              "groups": [
                0,
                0,
                0,
                0
              ],
              "weighted_group_total": 0
            },
            {
              "label": "Completion",
              "total": 5,
              "groups": [
                25,
                0,
                0,
                0
              ],
              "weighted_group_total": 5
            }
          ]
        }
      ]
    },
    {
      "id": "robodojo_mem",
      "title": "RoboDojo-Mem",
      "groups": [
        "Cover",
        "Swap B",
        "Swap T",
        "Press",
        "Imitate",
        "Conveyor"
      ],
      "counts": [
        1,
        1,
        1,
        1,
        1,
        1
      ],
      "photos": [
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_cover_blocks.png",
          "label": "Cover blocks",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/cover_blocks/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_swap_blocks.png",
          "label": "Swap blocks",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/swap_blocks/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_swap_T.png",
          "label": "Swap T",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/swap_T/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_press_by_number.png",
          "label": "Press by number",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/press_by_number/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_imitate_sorting_sequence.png",
          "label": "Imitate sorting",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/imitate_sorting_sequence/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        },
        {
          "src": "assets/current/benchmark-tasks/robodojo_mem_match_and_pick_from_conveyor.png",
          "label": "Match / conveyor",
          "source": "https://media.luminis-sim.com/robodojo_eval_videos/match_and_pick_from_conveyor/Q0_Preview/arx_x5/3_ckpt_name=api,action_type=joint/ep0-9/episode_0000000_cam_head_success.mp4"
        }
      ],
      "rows": [
        {
          "name": "HexaShell",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 98.89,
              "groups": [
                100,
                100,
                100,
                96.66666666666667,
                96.66666666666667,
                100
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "GPT-6 Astra",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 38.666666666666664,
              "groups": [
                46,
                0,
                18,
                70,
                36,
                62
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "SimpleMemVLA",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 33.166666666666664,
              "groups": [
                91,
                11,
                1,
                57,
                0,
                39
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "AgentMem (ours)",
          "ours": true,
          "metrics": [
            {
              "label": "SR",
              "total": 30.33,
              "groups": [
                70,
                6,
                4,
                48,
                0,
                54
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "Hy-Embodied-0.5",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 12.111666666666666,
              "groups": [
                27.33,
                2.67,
                0,
                22.67,
                0,
                20
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "EventVLA",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 4.778333333333333,
              "groups": [
                0,
                14.67,
                0,
                2.67,
                0,
                11.33
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "π₀.5",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 4.666666666666667,
              "groups": [
                13.33,
                0,
                0.67,
                0,
                0,
                14
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "GPT-5.5",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 1.6666666666666667,
              "groups": [
                0,
                0,
                0,
                0,
                0,
                10
              ]
            }
          ],
          "tenTask": null
        },
        {
          "name": "DeepSeek-Flash",
          "ours": false,
          "metrics": [
            {
              "label": "SR",
              "total": 1.6666666666666667,
              "groups": [
                0,
                0,
                0,
                0,
                0,
                10
              ]
            }
          ],
          "tenTask": null
        }
      ]
    }
  ]
};
