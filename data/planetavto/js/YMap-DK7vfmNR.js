!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "df06c160-6654-4b54-a01b-d7ecde471896", e._sentryDebugIdIdentifier = "sentry-dbid-df06c160-6654-4b54-a01b-d7ecde471896");
  } catch (e2) {
  }
})();
import { aZ as publicAssetsURL, a_ as _export_sfc, b1 as openBlock, b2 as createElementBlock, b3 as createBaseVNode, bb as toDisplayString, b4 as createCommentVNode, bo as createTextVNode, bw as renderSlot, bB as normalizeClass, bl as Fragment, bm as renderList, cg as useMango, bI as watch, bi as onMounted, b9 as createVNode, bn as withCtx, b0 as unref, bM as withDirectives, cy as vModelText, bC as isRef, bT as shallowRef, bp as ref, cu as ymGoal, aY as useRuntimeConfig } from "./entry-BT7JN4QJ.js";
import { S as StoreTransformer } from "./ymap-transformer-CMcV0iAu.js";
import { u as useClientWidth } from "./clientWidth-BOiVn1iI.js";
const _imports_0 = publicAssetsURL("/images/map/icons/util/close.svg");
const _imports_1 = publicAssetsURL("/images/map/icons/util/address.svg");
const _imports_2$1 = publicAssetsURL("/images/map/icons/util/date.svg");
const _imports_2 = publicAssetsURL("/images/map/icons/util/reserve.svg");
const _imports_3 = publicAssetsURL("/images/map/icons/util/payment.svg");
const _hoisted_1$2 = { class: "map-balloon-header body-badge-primary-lg" };
const _hoisted_2$2 = ["src"];
const _hoisted_3$1 = { class: "map-balloon__title" };
const _hoisted_4$1 = {
  key: 0,
  class: "map-balloon__price"
};
const _hoisted_5$1 = { class: "map-balloon-content body-main-primary" };
const _hoisted_6$1 = { class: "map-balloon__element" };
const _hoisted_7$1 = {
  key: 0,
  class: "map-balloon__element"
};
const _hoisted_8$1 = {
  key: 1,
  class: "map-balloon__element"
};
const _hoisted_9 = {
  key: 2,
  class: "map-balloon__element map-balloon__element--start"
};
const _hoisted_10 = {
  key: 3,
  class: "map-balloon__divider"
};
const _hoisted_11 = {
  key: 4,
  class: "map-balloon__element"
};
const _hoisted_12 = {
  key: 0,
  class: "title-h3-cardname-secondary"
};
const _hoisted_13 = { class: "map-balloon__text--orange body-badge-primary-lg" };
const _hoisted_14 = {
  key: 1,
  class: "title-h3-cardname-secondary"
};
const _hoisted_15 = {
  key: 5,
  class: "map-balloon__divider"
};
const _hoisted_16 = {
  key: 6,
  class: "map-balloon__element"
};
const _sfc_main$2 = {
  __name: "CommonMapBalloon",
  props: {
    currentPlacemark: {
      type: Object,
      default: () => ({})
    },
    showBalloon: {
      type: Boolean
    },
    priceForBalloon: {
      type: Object,
      default: () => ({})
    },
    priceForFreeDelivery: {
      type: Object,
      default: () => ({
        main: {
          show: false
        },
        boxberry: {
          show: false
        },
        cdek: {
          show: false
        },
        yandex: {
          show: false
        }
      })
    }
  },
  emits: ["closeBalloon"],
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass([[{ "map-balloon--visible": __props.showBalloon }], "map-balloon"])
      }, [
        createBaseVNode("div", _hoisted_1$2, [
          createBaseVNode("img", {
            src: __props.currentPlacemark.store.headerLogo,
            class: "map-balloon__logo"
          }, null, 8, _hoisted_2$2),
          createBaseVNode("div", _hoisted_3$1, toDisplayString(__props.currentPlacemark.store.headerTitle), 1),
          __props.currentPlacemark && __props.currentPlacemark.store && __props.currentPlacemark.store.ownerCode && __props.priceForBalloon && __props.priceForBalloon[__props.currentPlacemark.store.ownerCode] ? (openBlock(), createElementBlock("div", _hoisted_4$1, toDisplayString(__props.priceForBalloon[__props.currentPlacemark.store.ownerCode]), 1)) : createCommentVNode("", true),
          createBaseVNode("div", {
            class: "map-balloon__close",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("closeBalloon"))
          }, [..._cache[1] || (_cache[1] = [
            createBaseVNode("img", { src: _imports_0 }, null, -1)
          ])])
        ]),
        _cache[10] || (_cache[10] = createBaseVNode("div", { class: "map-balloon__divider" }, null, -1)),
        createBaseVNode("div", _hoisted_5$1, [
          createBaseVNode("div", _hoisted_6$1, [
            _cache[2] || (_cache[2] = createBaseVNode("div", { class: "map-balloon__icon" }, [
              createBaseVNode("img", { src: _imports_1 })
            ], -1)),
            createBaseVNode("div", null, toDisplayString(__props.currentPlacemark.store.address), 1)
          ]),
          __props.currentPlacemark.store.contentDate ? (openBlock(), createElementBlock("div", _hoisted_7$1, [
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "map-balloon__icon" }, [
              createBaseVNode("img", { src: _imports_2$1 })
            ], -1)),
            createBaseVNode("div", null, "Можно забрать: " + toDisplayString(__props.currentPlacemark.store.contentDate.toLowerCase()), 1)
          ])) : createCommentVNode("", true),
          __props.currentPlacemark.store.storeType !== "service" ? (openBlock(), createElementBlock("div", _hoisted_8$1, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "map-balloon__icon" }, [
              createBaseVNode("img", { src: _imports_2 })
            ], -1)),
            createBaseVNode("div", null, toDisplayString(__props.currentPlacemark.store.contentReserve), 1)
          ])) : createCommentVNode("", true),
          __props.currentPlacemark.store.contentPaymentOptions || __props.currentPlacemark.store.contentPaymentOptionsInfo ? (openBlock(), createElementBlock("div", _hoisted_9, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "map-balloon__icon" }, [
              createBaseVNode("img", { src: _imports_3 })
            ], -1)),
            createBaseVNode("div", null, [
              createBaseVNode("p", null, toDisplayString(__props.currentPlacemark.store.contentPaymentOptions), 1),
              createBaseVNode("p", null, toDisplayString(__props.currentPlacemark.store.contentPaymentOptionsInfo), 1)
            ])
          ])) : createCommentVNode("", true),
          __props.currentPlacemark.store.ownerCode && __props.priceForFreeDelivery && __props.priceForFreeDelivery[__props.currentPlacemark.store.ownerCode].show ? (openBlock(), createElementBlock("div", _hoisted_10)) : createCommentVNode("", true),
          __props.currentPlacemark.store.ownerCode && __props.priceForFreeDelivery && __props.priceForFreeDelivery[__props.currentPlacemark.store.ownerCode].show ? (openBlock(), createElementBlock("div", _hoisted_11, [
            __props.priceForFreeDelivery[__props.currentPlacemark.store.ownerCode].value > 0 ? (openBlock(), createElementBlock("div", _hoisted_12, [
              _cache[6] || (_cache[6] = createTextVNode(" До ", -1)),
              _cache[7] || (_cache[7] = createBaseVNode("span", { class: "map-balloon__text--orange body-main-primary" }, "бесплатной доставки в ПВЗ", -1)),
              _cache[8] || (_cache[8] = createTextVNode(" осталось ", -1)),
              createBaseVNode("span", _hoisted_13, toDisplayString(__props.priceForFreeDelivery[__props.currentPlacemark.store.ownerCode].value), 1)
            ])) : (openBlock(), createElementBlock("div", _hoisted_14, [..._cache[9] || (_cache[9] = [
              createBaseVNode("span", { class: "map-balloon__text--orange body-badge-primary-md" }, "Бесплатная доставка в ПВЗ", -1)
            ])]))
          ])) : createCommentVNode("", true),
          _ctx.$slots.btn ? (openBlock(), createElementBlock("div", _hoisted_15)) : createCommentVNode("", true),
          _ctx.$slots.btn ? (openBlock(), createElementBlock("div", _hoisted_16, [
            renderSlot(_ctx.$slots, "btn", {}, void 0, true)
          ])) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
};
const MapBalloon = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-caad8241"]]);
const _hoisted_1$1 = { class: "map-filters" };
const _hoisted_2$1 = ["onClick"];
const _sfc_main$1 = {
  __name: "CommonMapFilters",
  props: {
    filters: {
      type: Object
    }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.filters, (filter, index) => {
          return openBlock(), createElementBlock("div", {
            key: index,
            class: normalizeClass(["map-filters__el body-badge-primary-md", { "map-filters__el--check": filter.value }]),
            onClick: ($event) => _ctx.$emit("changeFilter", index)
          }, [
            createBaseVNode("div", {
              class: normalizeClass(["map-filters__el-icon", { "map-filters__el-icon--check": filter.value }])
            }, null, 2),
            createBaseVNode("div", null, toDisplayString(filter.description), 1)
          ], 10, _hoisted_2$1);
        }), 128))
      ]);
    };
  }
};
const MapFilters = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-6d1f1abc"]]);
const _hoisted_1 = { class: "map-ymap" };
const _hoisted_2 = {
  key: 0,
  class: "map-menu"
};
const _hoisted_3 = { class: "map-menu-controls" };
const _hoisted_4 = {
  key: 0,
  class: "map-search-results"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = {
  key: 1,
  class: "map-search"
};
const _hoisted_7 = {
  key: 1,
  class: "map-search-results"
};
const _hoisted_8 = ["onClick"];
const _sfc_main = {
  __name: "CommonMapYMap",
  props: {
    searchInputEnable: {
      type: Boolean,
      default: true
    },
    filters: {
      type: Object,
      default: () => {
      }
    },
    stores: {
      type: Array,
      default: () => []
    },
    city: {
      type: Object,
      default: () => {
      }
    },
    currentStoreId: {
      type: [Number, String],
      default: ""
    },
    priceForFreeDelivery: {
      type: Object,
      default: () => ({
        main: {
          show: false
        },
        boxberry: {
          show: false
        },
        cdek: {
          show: false
        },
        yandex: {
          show: false
        }
      })
    },
    priceForBalloon: {
      type: Object,
      default: () => {
      }
    },
    selectedPvzOrStoreForMap: {
      type: Object,
      default: () => ({
        id: null,
        coords: null,
        balloon: null
      })
    }
  },
  emits: ["closeMap", "setViewPoint", "changeFilter"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const { isMobileScreen } = useClientWidth();
    const map = shallowRef(null);
    const mapRef = shallowRef(null);
    const showBalloon = ref(false);
    const currentPlacemark = shallowRef({
      store: {},
      target: null
    });
    const searchResults = ref([]);
    const placemarks = shallowRef([]);
    const searchValue = ref("");
    const mobileSearchActive = ref(false);
    const closeMap = () => {
      closeBalloon();
      emit("closeMap");
      ymGoal("click cross");
    };
    const initScript = () => {
      const isScriptLoaded = Boolean(document.querySelector("#ymaps"));
      if (isScriptLoaded) {
        yaMapInit();
      } else {
        const script = document.createElement("script");
        script.id = "ymaps";
        script.src = useRuntimeConfig().public.ymaps;
        script.defer = true;
        document.body.appendChild(script);
        script.onload = () => {
          if (ymaps) {
            ymaps.ready({
              successCallback: () => {
                yaMapInit();
              },
              errorCallBack: (error) => {
                console.warn(error);
              }
            });
          }
        };
      }
    };
    const yaMapInit = () => {
      map.value = new ymaps.Map(
        mapRef.value,
        {
          center: props.city.coords,
          zoom: props.selectedPvzOrStoreForMap.id || props.selectedPvzOrStoreForMap.code ? 14 : 8,
          controls: [
            "zoomControl"
          ]
        },
        {
          suppressObsoleteBrowserNotifier: true,
          yandexMapDisablePoiInteractivity: true,
          suppressMapOpenBlock: true,
          balloonPanelMaxMapArea: Infinity
        }
      );
      generateClusters();
    };
    const generateClusters = () => {
      const gridSize = 128;
      map.value.geoObjects.removeAll();
      const cluster = new ymaps.Clusterer({
        gridSize,
        minClusterSize: 2,
        maxZoom: 20,
        clusterIcons: [
          {
            href: "/images/map/icons/balloon/small-cluster.svg",
            size: [40, 40],
            offset: [-20, -20]
          },
          {
            href: "/images/map/icons/balloon/big-cluster.svg",
            size: [60, 60],
            offset: [-30, -30]
          }
        ],
        clusterNumbers: [10]
      });
      let placemarksRes = generatePlacemarks(props.stores);
      if (!props.stores || props.stores.length === 0) {
        placemarksRes = [placemarkFabric(storeTransformer(props.selectedPvzOrStoreForMap))];
      }
      placemarks.value = placemarksRes;
      cluster.add(placemarks.value);
      map.value.geoObjects.add(cluster);
      map.value.events.add("click", closeBalloon);
      if (props.selectedPvzOrStoreForMap.id || props.selectedPvzOrStoreForMap.code) {
        focusPlacemark(props.selectedPvzOrStoreForMap);
      }
    };
    const generatePlacemarks = (stores) => {
      return stores.map((store) => placemarkFabric(storeTransformer(store)));
    };
    const storeTransformer = (store) => {
      if (!store.owner_code) {
        store.owner_code = store.department?.owner_code || "";
      }
      return {
        coords: StoreTransformer.coords(store),
        id: StoreTransformer.id(store),
        address: StoreTransformer.address(store),
        balloon: StoreTransformer.balloon(store),
        isNew: StoreTransformer.isNew(store),
        headerTitle: StoreTransformer.headerTitle(store),
        headerLogo: StoreTransformer.headerLogo(store),
        contentDate: StoreTransformer.contentDate(store),
        contentReserve: StoreTransformer.contentReserve(store),
        contentPaymentOptions: StoreTransformer.contentPaymentOptions(store),
        contentPaymentOptionsInfo: StoreTransformer.contentPaymentOptionsInfo(store),
        ownerCode: StoreTransformer.ownerCode(store),
        storeType: StoreTransformer.storeType(store)
      };
    };
    const placemarkFabric = (store) => {
      const placemark = new ymaps.Placemark(store.coords, {
        id: store.id,
        balloonIcons: store.balloon
      }, {
        hideIconOnBalloonOpen: false,
        iconLayout: "default#image",
        iconImageHref: props.selectedPvzOrStoreForMap.id === store.id ? store.balloon.selected : store.balloon.default,
        iconImageSize: [64, 64],
        iconImageOffset: [-38, -58]
      });
      placemark.events?.add("click", async (e) => {
        currentPlacemark.value.target = e.get("target");
        currentPlacemark.value.store = store;
        emit("setViewPoint", store);
        map.value.setCenter([store.coords[0] - 18e-4, store.coords[1]], 16, { duration: 300 });
        currentPlacemark.value.target.options.set({
          iconImageHref: store.balloon.active
        });
        showBalloon.value = true;
      });
      return placemark;
    };
    const closeBalloon = async () => {
      showBalloon.value = false;
      if (currentPlacemark.value.target) {
        currentPlacemark.value.target.options.set({
          iconImageHref: props.selectedPvzOrStoreForMap.id === currentPlacemark.value.store.id ? currentPlacemark.value.store.balloon.selected : currentPlacemark.value.store.balloon.default
        });
      }
    };
    const search = (value) => {
      closeBalloon();
      if (!value) {
        searchResults.value = [];
      } else {
        const lowerValue = value.toLowerCase();
        searchResults.value = [];
        for (let i = 0; i < props.stores.length; i++) {
          const store = props.stores[i];
          if (!store.owner_code) {
            store.owner_code = store.department?.owner_code || "";
          }
          const address = StoreTransformer.address(store);
          if (address.toLowerCase().includes(lowerValue)) {
            searchResults.value.push({ ...store, addressForView: address });
          }
          if (searchResults.value.length === 4) {
            break;
          }
        }
      }
    };
    const focusPlacemark = (store) => {
      const id = store.id || store.code;
      const placemark = placemarks.value.find((el) => el.properties.get("id") === id);
      placemark.events.fire("click");
      searchResults.value = [];
      searchValue.value = "";
    };
    const { hide: hideMango, show: showMango } = useMango();
    watch(() => props.showBalloon, (newValue) => {
      if (newValue) {
        hideMango();
      } else {
        showMango();
      }
    });
    onMounted(async () => {
      initScript();
    });
    __expose({
      focusPlacemark
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          ref_key: "mapRef",
          ref: mapRef,
          class: "map-ymap__el"
        }, null, 512),
        createVNode(MapBalloon, {
          currentPlacemark: unref(currentPlacemark),
          showBalloon: unref(showBalloon),
          priceForFreeDelivery: __props.priceForFreeDelivery,
          priceForBalloon: __props.priceForBalloon,
          onCloseBalloon: closeBalloon
        }, {
          btn: withCtx(() => [
            renderSlot(_ctx.$slots, "btn", {}, void 0, true)
          ]),
          _: 3
        }, 8, ["currentPlacemark", "showBalloon", "priceForFreeDelivery", "priceForBalloon"]),
        createVNode(MapFilters, {
          filters: __props.filters,
          onChangeFilter: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("changeFilter", $event))
        }, null, 8, ["filters"]),
        unref(isMobileScreen) ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", {
              class: "map-menu-controls__search",
              onClick: _cache[3] || (_cache[3] = ($event) => mobileSearchActive.value = !unref(mobileSearchActive))
            }, [
              _cache[6] || (_cache[6] = createBaseVNode("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "20",
                height: "20",
                viewBox: "0 0 20 20",
                fill: "none"
              }, [
                createBaseVNode("path", {
                  d: "M15.0258 13.8474L18.5947 17.4163L17.4162 18.5948L13.8473 15.0259C12.564 16.0525 10.9366 16.6667 9.16663 16.6667C5.02663 16.6667 1.66663 13.3067 1.66663 9.16669C1.66663 5.02669 5.02663 1.66669 9.16663 1.66669C13.3066 1.66669 16.6666 5.02669 16.6666 9.16669C16.6666 10.9367 16.0525 12.5641 15.0258 13.8474ZM13.3539 13.229C14.3729 12.1789 15 10.7464 15 9.16669C15 5.94377 12.3895 3.33335 9.16663 3.33335C5.94371 3.33335 3.33329 5.94377 3.33329 9.16669C3.33329 12.3896 5.94371 15 9.16663 15C10.7463 15 12.1788 14.3729 13.229 13.3539L13.3539 13.229Z",
                  fill: "#020811",
                  "fill-opacity": "0.6"
                })
              ], -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(searchValue) ? searchValue.value = $event : null),
                type: "text",
                class: "map-menu-controls__search-input body-buttons-primary",
                placeholder: "Поиск",
                onInput: _cache[2] || (_cache[2] = ($event) => search($event.target.value))
              }, null, 544), [
                [vModelText, unref(searchValue)]
              ])
            ]),
            createBaseVNode("div", {
              class: "map-menu-controls__close",
              onClick: closeMap
            }, [..._cache[7] || (_cache[7] = [
              createBaseVNode("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "20",
                height: "20",
                viewBox: "0 0 20 20",
                fill: "none"
              }, [
                createBaseVNode("path", {
                  "fill-rule": "evenodd",
                  "clip-rule": "evenodd",
                  d: "M13.8551 12.5254L11.411 10.0004L13.8551 7.47457C14.2706 7.09905 14.2706 6.49046 13.8551 6.11495C13.4397 5.73943 12.7656 5.73943 12.3502 6.11495L10 8.54284L7.64991 6.11495C7.2345 5.73943 6.56124 5.73943 6.14493 6.11495C5.72952 6.49046 5.72952 7.09905 6.14493 7.47457L8.58907 10.0004L6.14493 12.5254C5.72952 12.9009 5.72952 13.5095 6.14493 13.885C6.56035 14.2605 7.2336 14.2605 7.64991 13.885L10 11.4571L12.3502 13.885C12.7665 14.2605 13.4397 14.2605 13.8551 13.885C14.2706 13.5095 14.2697 12.9009 13.8551 12.5254Z",
                  fill: "#020811",
                  "fill-opacity": "0.6"
                })
              ], -1)
            ])]),
            unref(searchResults).length ? (openBlock(), createElementBlock("div", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(searchResults), (searchResult) => {
                return openBlock(), createElementBlock("div", {
                  key: searchResult.id,
                  onClick: ($event) => focusPlacemark(searchResult)
                }, toDisplayString(searchResult.addressForView), 9, _hoisted_5);
              }), 128))
            ])) : createCommentVNode("", true)
          ])
        ])) : (openBlock(), createElementBlock("div", _hoisted_6, [
          _cache[8] || (_cache[8] = createBaseVNode("div", { class: "map-search__icon" }, [
            createBaseVNode("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: "16",
              height: "16",
              viewBox: "0 0 16 16",
              fill: "none"
            }, [
              createBaseVNode("path", {
                d: "M12.0206 11.078L14.8757 13.9332L13.9329 14.876L11.0778 12.0208C10.0512 12.8422 8.74925 13.3335 7.33325 13.3335C4.02125 13.3335 1.33325 10.6455 1.33325 7.3335C1.33325 4.0215 4.02125 1.3335 7.33325 1.3335C10.6453 1.3335 13.3333 4.0215 13.3333 7.3335C13.3333 8.7495 12.8419 10.0514 12.0206 11.078ZM10.6831 10.5834C11.4983 9.74323 11.9999 8.59723 11.9999 7.3335C11.9999 4.75516 9.91159 2.66683 7.33325 2.66683C4.75492 2.66683 2.66659 4.75516 2.66659 7.3335C2.66659 9.91183 4.75492 12.0002 7.33325 12.0002C8.59699 12.0002 9.74299 11.4985 10.5831 10.6833L10.6831 10.5834Z",
                fill: "#020811",
                "fill-opacity": "0.6"
              })
            ])
          ], -1)),
          __props.searchInputEnable ? withDirectives((openBlock(), createElementBlock("input", {
            key: 0,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(searchValue) ? searchValue.value = $event : null),
            type: "text",
            class: "map-search__input title-h3-cardname-secondary",
            placeholder: "Поиск адреса",
            onInput: _cache[5] || (_cache[5] = ($event) => search($event.target.value))
          }, null, 544)), [
            [vModelText, unref(searchValue)]
          ]) : createCommentVNode("", true),
          unref(searchResults).length ? (openBlock(), createElementBlock("div", _hoisted_7, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(searchResults), (searchResult) => {
              return openBlock(), createElementBlock("div", {
                key: searchResult.id,
                onClick: ($event) => focusPlacemark(searchResult)
              }, toDisplayString(searchResult.addressForView), 9, _hoisted_8);
            }), 128))
          ])) : createCommentVNode("", true)
        ]))
      ]);
    };
  }
};
const YMap = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d7fed6db"]]);
export {
  YMap as Y,
  _imports_2 as _,
  _imports_3 as a
};
