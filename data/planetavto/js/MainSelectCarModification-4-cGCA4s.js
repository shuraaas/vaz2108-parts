const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Popover-VcrBjwBc.js","./entry-BT7JN4QJ.js","./entry.DbKq0CpN.css","./index-BnYK4g_T.js","./Popover.DH5yVS6_.css","./SCMScreen-B1zfZ0M4.js","./useLaximo-cLsK-5Zu.js","./SCMScreen.BfJORLnL.css"])))=>i.map(i=>d[i]);
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "4c521f6e-fa03-40c0-b9e7-6317f71376da", e._sentryDebugIdIdentifier = "sentry-dbid-4c521f6e-fa03-40c0-b9e7-6317f71376da");
  } catch (e2) {
  }
})();
import { a_ as _export_sfc, b8 as useNuxtApp, bq as useRouter, bS as useGarageStore, bX as watchEffect, bM as withDirectives, b0 as unref, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bl as Fragment, bb as toDisplayString, d6 as getCarName, bo as createTextVNode, bW as withModifiers, b4 as createCommentVNode, d7 as getCarParams, b9 as createVNode, ba as IconBase, bB as normalizeClass, bn as withCtx, be as createBlock, bm as renderList, bF as __nuxt_component_0, bd as computed, d8 as requestIdleCallbackSafariAdapter, bp as ref, bt as defineAsyncComponent, bu as __vitePreload, cu as ymGoal, cK as useUserStore, bI as watch, bi as onMounted, ce as routes } from "./entry-BT7JN4QJ.js";
import { v as vOnClickOutside } from "./index-BnYK4g_T.js";
const _hoisted_1 = { key: 0 };
const _hoisted_2 = { class: "selected-car-title-content__name title-h3-subhead" };
const _hoisted_3 = { class: "selected-car-title-content__params title-h3-cardname-primary-sm" };
const _hoisted_4 = { key: 1 };
const _hoisted_5 = { class: "selected-car-title-content__name title-h3-subhead" };
const _hoisted_6 = { class: "selected-car-title-content__params title-h3-cardname-primary-sm" };
const _hoisted_7 = { key: 2 };
const _hoisted_8 = { key: 3 };
const _hoisted_9 = { class: "selected-car-title-content__name title-h3-subhead" };
const _hoisted_10 = { key: 4 };
const _hoisted_11 = { class: "selected-car-title-content__params title-h3-cardname-primary-sm" };
const _hoisted_12 = {
  key: 1,
  class: "selected-car-title-content"
};
const _hoisted_13 = { class: "selected-car-title-content__name title-h3-subhead" };
const _hoisted_14 = { class: "selected-car-title-content__params title-h3-cardname-primary-sm" };
const _hoisted_15 = {
  key: 2,
  class: "selected-car-title-content"
};
const _hoisted_16 = { class: "selected-car-title__icon" };
const _hoisted_17 = { class: "selected-car__car-menu" };
const _hoisted_18 = {
  key: 0,
  class: "car-menu"
};
const _hoisted_19 = ["onClick"];
const _hoisted_20 = {
  key: 0,
  class: "car-menu__car-icon--selected"
};
const _hoisted_21 = {
  key: 1,
  class: "car-menu__car-icon"
};
const _hoisted_22 = ["src"];
const _hoisted_23 = { class: "car-menu__car-title" };
const _hoisted_24 = { class: "car-menu__car-title-name title-h3-cardname-secondary" };
const _hoisted_25 = { class: "car-menu__car-title-params body-badge-primary-sm" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = {
  key: 1,
  class: "car-menu-divider"
};
const _hoisted_28 = {
  key: 2,
  class: "car-menu"
};
const _hoisted_29 = ["onClick"];
const _hoisted_30 = {
  key: 0,
  class: "car-menu__car-icon--selected"
};
const _hoisted_31 = {
  key: 1,
  class: "car-menu__car-icon"
};
const _hoisted_32 = ["src"];
const _hoisted_33 = { class: "car-menu__car-title" };
const _hoisted_34 = { class: "car-menu__car-title-name title-h3-cardname-secondary" };
const _hoisted_35 = { class: "car-menu__car-title-params body-badge-primary-sm" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = {
  key: 3,
  class: "car-menu-divider"
};
const _hoisted_38 = { class: "car-menu-add-button__icon" };
const _hoisted_39 = { class: "car-menu-add-button__post-icon" };
const _hoisted_40 = { class: "car-menu-add-button__icon" };
const _hoisted_41 = { class: "car-menu-add-button__post-icon" };
const _hoisted_42 = { class: "car-menu-add-button__icon" };
const _hoisted_43 = { class: "car-menu-add-button__post-icon" };
const _sfc_main$1 = {
  __name: "CommonSelectCarModificationDefaultSCMSelectedCar",
  props: {
    applicability: {
      type: Object,
      default: () => ({
        isNotApplicable: false,
        isApplicable: false,
        vinIsNotFound: false,
        isMultiplyVin: false,
        isLaximoError: false
      })
    },
    variant: {
      type: String,
      validator: (value) => {
        return ["white", "default"].includes(value);
      },
      default: "default"
    }
  },
  emits: ["resetCar", "openModal"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const Popover = defineAsyncComponent(() => __vitePreload(() => import("./Popover-VcrBjwBc.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url));
    const { $device } = useNuxtApp();
    const emit = __emit;
    const props = __props;
    const router = useRouter();
    const garageStore = useGarageStore();
    const queryCars = computed(() => garageStore.queryCars);
    const garageCars = computed(() => garageStore.cars);
    const selectedCar = computed(() => garageStore.selectedCar);
    const visible = ref(false);
    const isSelectedCar = (car) => {
      if (!selectedCar.value) {
        return false;
      }
      if (selectedCar.value.id && car.id) {
        return selectedCar.value.id === car.id;
      } else {
        return selectedCar.value.recentlyId === car.recentlyId;
      }
    };
    const onCarClick = (car, event) => {
      if (!isSelectedCar(car) && event.target.dataset.type !== "delete") {
        requestIdleCallbackSafariAdapter(() => {
          garageStore.selectedCar = car;
          closeCarMenu();
          ymGoal("Car in the picker");
          if (car.type === "recently") ymGoal("previously searched for");
          if (car.type === "garage") ymGoal("addition from garage");
        });
      }
    };
    const toggleCarMenu = () => requestIdleCallbackSafariAdapter(
      () => {
        if (visible.value) {
          closeCarMenu();
        } else if (queryCars.value.length || garageCars.value.length) {
          visible.value = true;
        } else {
          emit("resetCar", { withReopen: true });
        }
      }
    );
    const closeCarMenu = () => requestIdleCallbackSafariAdapter(() => {
      visible.value = false;
    });
    const isApplicability = computed(() => Object.values(props.applicability || {}).some((v) => v === true));
    watchEffect(() => {
      if (queryCars.value.length + garageCars.value.length === 0) {
        closeCarMenu();
      }
    });
    __expose({
      closeCarMenu
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return withDirectives((openBlock(), createElementBlock("div", {
        class: normalizeClass(["selected-car", { "selected-car--white": __props.variant === "white" }])
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["selected-car-title", [
            `selected-car-title--${__props.variant}`,
            { "is-warning": unref(selectedCar) && (__props.applicability.isNotApplicable || __props.applicability.vinIsNotFound || __props.applicability.isLaximoError) },
            { "is-caution": __props.applicability.isMultiplyVin },
            { "is-success": __props.applicability.isApplicable }
          ]]),
          onClick: toggleCarMenu
        }, [
          unref(isApplicability) && unref(selectedCar) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            __props.applicability.isApplicable ? (openBlock(), createElementBlock("div", _hoisted_1, [
              createBaseVNode("p", _hoisted_2, " Товар применим для " + toDisplayString(unref(getCarName)(unref(selectedCar))), 1),
              createBaseVNode("p", _hoisted_3, [
                _cache[7] || (_cache[7] = createTextVNode(" Помощь экспертов по подбору · ", -1)),
                createBaseVNode("a", {
                  href: "tel:8-800-5000-150",
                  onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                  }, ["stop"]))
                }, "8 (800) 5000-150")
              ])
            ])) : __props.applicability.isNotApplicable ? (openBlock(), createElementBlock("div", _hoisted_4, [
              createBaseVNode("p", _hoisted_5, " Товар не применим к " + toDisplayString(unref(getCarName)(unref(selectedCar))), 1),
              createBaseVNode("p", _hoisted_6, [
                _cache[8] || (_cache[8] = createTextVNode(" Помощь экспертов по подбору · ", -1)),
                createBaseVNode("a", {
                  href: "tel:8-800-5000-150",
                  onClick: _cache[1] || (_cache[1] = withModifiers(() => {
                  }, ["stop"]))
                }, "8 (800) 5000-150")
              ])
            ])) : __props.applicability.vinIsNotFound ? (openBlock(), createElementBlock("div", _hoisted_7, [..._cache[9] || (_cache[9] = [
              createBaseVNode("p", { class: "selected-car-title-content__name title-h3-subhead" }, "Укажите VIN для проверки применимости", -1),
              createBaseVNode("p", { class: "selected-car-title-content__params title-h3-cardname-primary-sm" }, "Выберите другой автомобиль или добавьте новый", -1)
            ])])) : __props.applicability.isMultiplyVin ? (openBlock(), createElementBlock("div", _hoisted_8, [
              createBaseVNode("p", _hoisted_9, [
                _cache[10] || (_cache[10] = createTextVNode(" Необходимо ", -1)),
                createBaseVNode("span", {
                  class: "selected-car-title-content__name_underline",
                  onClick: _cache[2] || (_cache[2] = withModifiers(($event) => _ctx.$emit("openModal"), ["stop"]))
                }, "уточнить модификацию"),
                _cache[11] || (_cache[11] = createTextVNode(" автомобиля для проверки применимости. ", -1))
              ])
            ])) : __props.applicability.isLaximoError ? (openBlock(), createElementBlock("div", _hoisted_10, [
              _cache[13] || (_cache[13] = createBaseVNode("p", { class: "selected-car-title-content__name title-h3-subhead" }, "Не удалось подобрать точно под авто", -1)),
              createBaseVNode("p", _hoisted_11, [
                _cache[12] || (_cache[12] = createTextVNode(" Помощь экспертов по подбору · ", -1)),
                createBaseVNode("a", {
                  href: "tel:8-800-5000-150",
                  onClick: _cache[3] || (_cache[3] = withModifiers(() => {
                  }, ["stop"]))
                }, "8 (800) 5000-150")
              ])
            ])) : createCommentVNode("", true)
          ], 64)) : unref(selectedCar) ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createBaseVNode("div", _hoisted_13, toDisplayString(unref(getCarName)(unref(selectedCar))), 1),
            createBaseVNode("div", _hoisted_14, toDisplayString(unref(getCarParams)(unref(selectedCar)).string), 1)
          ])) : (openBlock(), createElementBlock("div", _hoisted_15, [..._cache[14] || (_cache[14] = [
            createBaseVNode("div", { class: "selected-car-title-content__name title-h3-subhead" }, " Выбрать автомобиль ", -1),
            createBaseVNode("div", { class: "selected-car-title-content__params title-h3-cardname-primary-sm" }, " или добавить новый ", -1)
          ])])),
          createBaseVNode("div", _hoisted_16, [
            createVNode(IconBase, {
              name: "arrows/angle-down",
              width: 28,
              height: 28
            })
          ])
        ], 2),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            unref(visible) ? (openBlock(), createBlock(unref(Popover), {
              key: 0,
              onCloseModal: closeCarMenu
            }, {
              title: withCtx(() => [..._cache[15] || (_cache[15] = [
                createTextVNode(" Выбор автомобиля ", -1)
              ])]),
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_17, [
                  unref(garageCars).length ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[17] || (_cache[17] = createBaseVNode("div", { class: "car-menu__title body-badge-primary-sm" }, " Автомобили в гараже ", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(garageCars), (car, i) => {
                      return openBlock(), createElementBlock("div", {
                        key: i,
                        class: normalizeClass(["car-menu__car", [{ "car-menu__car--selected": isSelectedCar(car) }]]),
                        onClick: ($event) => onCarClick(car, $event)
                      }, [
                        isSelectedCar(car) ? (openBlock(), createElementBlock("div", _hoisted_20, [
                          createVNode(IconBase, {
                            name: "control/check-mark",
                            width: 24,
                            height: 24
                          })
                        ])) : (openBlock(), createElementBlock("div", _hoisted_21, [
                          car.automodel && car.automodel.image ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: car.automodel.image,
                            alt: "car-icon"
                          }, null, 8, _hoisted_22)) : createCommentVNode("", true)
                        ])),
                        createBaseVNode("div", _hoisted_23, [
                          createBaseVNode("div", _hoisted_24, toDisplayString(unref(getCarName)(car)), 1),
                          createBaseVNode("div", _hoisted_25, [
                            createTextVNode(" VIN/Frame: " + toDisplayString(car.vin || "—"), 1),
                            _cache[16] || (_cache[16] = createBaseVNode("br", null, null, -1)),
                            createTextVNode("Год выпуска: " + toDisplayString(car.year && car.year.value || "—"), 1)
                          ]),
                          createBaseVNode("button", {
                            "data-type": "delete",
                            class: "car-menu__car-remove",
                            onClick: withModifiers(($event) => unref(garageStore).deleteCar({ car }), ["stop"])
                          }, [
                            createVNode(IconBase, {
                              name: "control/trash",
                              width: 24,
                              height: 24
                            })
                          ], 8, _hoisted_26)
                        ])
                      ], 10, _hoisted_19);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  unref(garageCars).length ? (openBlock(), createElementBlock("div", _hoisted_27)) : createCommentVNode("", true),
                  unref(queryCars).length ? (openBlock(), createElementBlock("div", _hoisted_28, [
                    _cache[19] || (_cache[19] = createBaseVNode("div", { class: "car-menu__title body-badge-primary-sm" }, " Ранее вы искали ", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(queryCars), (car, i) => {
                      return openBlock(), createElementBlock("div", {
                        key: i,
                        class: normalizeClass(["car-menu__car", [{ "car-menu__car--selected": isSelectedCar(car) }]]),
                        onClick: ($event) => onCarClick(car, $event)
                      }, [
                        isSelectedCar(car) ? (openBlock(), createElementBlock("div", _hoisted_30, [
                          createVNode(IconBase, {
                            name: "control/check-mark",
                            width: 24,
                            height: 24
                          })
                        ])) : (openBlock(), createElementBlock("div", _hoisted_31, [
                          car.automodel && car.automodel.image ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: car.automodel.image,
                            alt: "car-icon"
                          }, null, 8, _hoisted_32)) : createCommentVNode("", true)
                        ])),
                        createBaseVNode("div", _hoisted_33, [
                          createBaseVNode("div", _hoisted_34, toDisplayString(unref(getCarName)(car)), 1),
                          createBaseVNode("div", _hoisted_35, [
                            createTextVNode(" VIN/Frame: " + toDisplayString(car.vin || "—"), 1),
                            _cache[18] || (_cache[18] = createBaseVNode("br", null, null, -1)),
                            createTextVNode("Год выпуска: " + toDisplayString(car.year && car.year.value || "—"), 1)
                          ]),
                          createBaseVNode("button", {
                            "data-type": "delete",
                            class: "car-menu__car-remove",
                            onClick: withModifiers(($event) => unref(garageStore).deleteCar({ car }), ["stop"])
                          }, [
                            createVNode(IconBase, {
                              name: "control/trash",
                              width: 24,
                              height: 24
                            })
                          ], 8, _hoisted_36)
                        ])
                      ], 10, _hoisted_29);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  unref(queryCars).length ? (openBlock(), createElementBlock("div", _hoisted_37)) : createCommentVNode("", true),
                  createBaseVNode("div", {
                    class: normalizeClass(["car-menu", [{ "car-menu--sticky": unref($device).isMobile }]])
                  }, [
                    createBaseVNode("div", {
                      class: "car-menu-add-button",
                      onClick: _cache[4] || (_cache[4] = ($event) => (emit("resetCar", { withReopen: true }), toggleCarMenu()))
                    }, [
                      createBaseVNode("div", _hoisted_38, [
                        createVNode(IconBase, {
                          name: "car/car-plus",
                          width: 28,
                          height: 28
                        })
                      ]),
                      _cache[20] || (_cache[20] = createBaseVNode("div", null, [
                        createBaseVNode("div", { class: "car-menu-add-button__title title-h3-cardname-secondary" }, " Добавить новый автомобиль "),
                        createBaseVNode("div", { class: "car-menu-add-button__subtitle body-badge-primary-sm" }, " Указав марку и модель ")
                      ], -1)),
                      createBaseVNode("div", _hoisted_39, [
                        createVNode(IconBase, {
                          name: "arrows/angle-right",
                          width: 28,
                          height: 28
                        })
                      ])
                    ]),
                    createBaseVNode("div", {
                      class: "car-menu-add-button",
                      onClick: _cache[5] || (_cache[5] = ($event) => unref(router).push("/account/garage"))
                    }, [
                      createBaseVNode("div", _hoisted_40, [
                        createVNode(IconBase, {
                          name: "car/car",
                          width: 28,
                          height: 28
                        })
                      ]),
                      _cache[21] || (_cache[21] = createBaseVNode("div", null, [
                        createBaseVNode("div", { class: "car-menu-add-button__title title-h3-cardname-secondary" }, " Перейти в гараж "),
                        createBaseVNode("div", { class: "car-menu-add-button__subtitle body-badge-primary-sm" }, " Можно добавить, перенести, удалить автомобили ")
                      ], -1)),
                      createBaseVNode("div", _hoisted_41, [
                        createVNode(IconBase, {
                          name: "arrows/angle-right",
                          width: 28,
                          height: 28
                        })
                      ])
                    ]),
                    createBaseVNode("div", {
                      class: "car-menu-add-button",
                      onClick: _cache[6] || (_cache[6] = ($event) => (emit("resetCar"), toggleCarMenu()))
                    }, [
                      createBaseVNode("div", _hoisted_42, [
                        createVNode(IconBase, {
                          name: "arrows/redo",
                          width: 28,
                          height: 28
                        })
                      ]),
                      _cache[22] || (_cache[22] = createBaseVNode("div", null, [
                        createBaseVNode("div", { class: "car-menu-add-button__title title-h3-cardname-secondary" }, " Сбросить выбор "),
                        createBaseVNode("div", { class: "car-menu-add-button__subtitle body-badge-primary-sm" }, " Выбранная машина не удалится из списка ")
                      ], -1)),
                      createBaseVNode("div", _hoisted_43, [
                        createVNode(IconBase, {
                          name: "arrows/angle-right",
                          width: 28,
                          height: 28
                        })
                      ])
                    ])
                  ], 2)
                ])
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ]),
          _: 1
        })
      ], 2)), [
        [unref(vOnClickOutside), closeCarMenu]
      ]);
    };
  }
};
const SCMSelectedCar = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-aab0a6f0"]]);
const _sfc_main = {
  __name: "CommonSelectCarModificationMainSelectCarModification",
  props: {
    typeFromPage: {
      type: String,
      validator: (value) => {
        return [
          "IndexSelectCarModification",
          "CatalogSelectCarModification",
          "MarkModelSelectCarModification",
          "CarServicesSelectCarModification",
          "CartModelSelectCarModification",
          "CompatibilitySelectCarModification",
          "GarageSelectCarModification"
        ].includes(value);
      },
      default: "CatalogSelectCarModification"
    },
    variant: {
      type: String,
      validator: (value) => {
        return ["white", "default"].includes(value);
      },
      default: "default"
    },
    catalogCategory: {
      type: Object,
      default: () => null
    },
    applicability: {
      type: Object,
      default: () => ({
        isNotApplicable: false,
        isApplicable: false,
        vinIsNotFound: false,
        isMultiplyVin: false,
        isLaximoError: false
      })
    }
  },
  emits: ["mounted"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const Popover = defineAsyncComponent(() => __vitePreload(() => import("./Popover-VcrBjwBc.js"), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url));
    const SCMScreen = defineAsyncComponent(() => __vitePreload(() => import("./SCMScreen-B1zfZ0M4.js"), true ? __vite__mapDeps([5,1,2,6,7]) : void 0, import.meta.url));
    const garageStore = useGarageStore();
    const selectedCar = computed(() => garageStore.selectedCar);
    const { $api } = useNuxtApp();
    const scmSelectedCarRef = ref(null);
    const emit = __emit;
    const props = __props;
    const visible = ref(false);
    const scmOptions = computed(() => {
      switch (props.typeFromPage) {
        case "IndexSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [
              { id: 0, name: "Запчасти", slug: "avtozapchasti", selected: true },
              { id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: false },
              { id: 2, name: "Диски", slug: "diski", selected: false },
              { id: 3, name: "АКБ", slug: "akkumulyatornyye-bataryei", selected: false },
              { id: 4, name: "Щётки", slug: "shchytki-ctyekloochistityelya", selected: false }
            ]
          };
        case "CatalogSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [
              { id: 0, name: "Запчасти", slug: "avtozapchasti", selected: true }
            ]
          };
        case "MarkModelSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [{ id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: true }]
          };
        case "CartModelSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [{ id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: true }]
          };
        case "CompatibilitySelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [{ id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: true }]
          };
        case "CarServicesSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [
              { id: 0, name: "Запчасти", slug: "avtozapchasti", selected: true }
            ]
          };
        case "GarageSelectCarModification":
          return {
            typeFromPage: props.typeFromPage,
            categories: [{ id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: true }]
          };
        default:
          return {
            typeFromPage: props.typeFromPage,
            categories: [
              { id: 0, name: "Запчасти", slug: "avtozapchasti", selected: true },
              { id: 1, name: "Шины", slug: "lyegkovyye-shiny", selected: false },
              { id: 2, name: "Диски", slug: "diski", selected: false },
              { id: 3, name: "АКБ", slug: "akkumulyatornyye-bataryei", selected: false },
              { id: 4, name: "Щётки", slug: "shchytki-ctyekloochistityelya", selected: false }
            ]
          };
      }
    });
    const initComponent = () => {
      visible.value = true;
    };
    const destroyComponent = () => {
      visible.value = false;
      if (selectedCar.value?.mark?.value && !selectedCar.value?.modification?.value) ymGoal("Closed Clarifications");
    };
    const onResetCar = (options = { withReopen: false }) => {
      requestIdleCallbackSafariAdapter(() => {
        garageStore.selectedCar = null;
        if (options.withReopen) {
          setTimeout(() => {
            initComponent();
          }, 200);
        }
        ymGoal("Auto reset");
      });
    };
    const userStore = useUserStore();
    watch(selectedCar, async (newCar) => {
      if (!newCar) {
        return;
      }
      if (newCar && newCar.laximoIsOutdated && userStore.user.id) {
        await $api.get(routes.userCarsAPI.getByCarId(newCar.id)).then(async () => {
          await garageStore.fetchUserCars({
            userId: userStore.user.id
          });
        });
      }
      if (props.typeFromPage === "CatalogSelectCarModification" && !newCar.laximo && newCar.mark?.catalog_type !== "acat_by_auto" && props.catalogCategory?.picker_type === "vin") {
        scmSelectedCarRef.value.closeCarMenu();
        initComponent();
      } else if (props.typeFromPage === "CompatibilitySelectCarModification" && !newCar.modification?.id) {
        scmSelectedCarRef.value.closeCarMenu();
      } else if (props.typeFromPage === "MarkModelSelectCarModification" && !newCar.modification?.id) {
        scmSelectedCarRef.value.closeCarMenu();
        initComponent();
      } else if (props.typeFromPage === "CartModelSelectCarModification" && !newCar.modification?.id) {
        scmSelectedCarRef.value.closeCarMenu();
        initComponent();
      }
    });
    onMounted(() => {
      setTimeout(() => {
        if (props.typeFromPage === "CatalogSelectCarModification" && props.catalogCategory?.picker_type === "vin") {
          if (selectedCar.value && !selectedCar.value.laximo && selectedCar.value.mark?.catalog_type !== "acat_by_auto") {
            initComponent();
          }
        } else if (props.typeFromPage === "MarkModelSelectCarModification") {
          if (selectedCar.value && !selectedCar.value.modification?.id) {
            initComponent();
          }
        }
        emit("mounted");
      }, 1e3);
    });
    __expose({
      initComponent
    });
    return (_ctx, _cache) => {
      const _component_ClientOnly = __nuxt_component_0;
      return openBlock(), createElementBlock("div", null, [
        createVNode(SCMSelectedCar, {
          ref_key: "scmSelectedCarRef",
          ref: scmSelectedCarRef,
          variant: __props.variant,
          applicability: __props.applicability,
          onResetCar,
          onOpenModal: initComponent
        }, null, 8, ["variant", "applicability"]),
        createVNode(_component_ClientOnly, null, {
          default: withCtx(() => [
            unref(visible) ? (openBlock(), createBlock(unref(Popover), {
              key: 0,
              onCloseModal: destroyComponent
            }, {
              title: withCtx(() => [..._cache[0] || (_cache[0] = [
                createTextVNode(" Выбор автомобиля ", -1)
              ])]),
              default: withCtx(({ closeModal }) => [
                createVNode(unref(SCMScreen), {
                  catalogCategory: __props.catalogCategory,
                  scmOptions: unref(scmOptions),
                  onCloseModal: closeModal
                }, null, 8, ["catalogCategory", "scmOptions", "onCloseModal"])
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]);
    };
  }
};
export {
  _sfc_main as default
};
