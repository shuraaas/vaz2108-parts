!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
    var n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "add75137-bc0a-4bdd-b500-6d5fb4485fee", e._sentryDebugIdIdentifier = "sentry-dbid-add75137-bc0a-4bdd-b500-6d5fb4485fee");
  } catch (e2) {
  }
})();
import { cL as reactive } from "./entry-BT7JN4QJ.js";
class ScrollSnapPlugin {
  /**
   * Reference to the slider this plugin is attached to.
   */
  slider;
  constructor() {
    this.slider = null;
  }
}
class ScrollSnapDraggable extends ScrollSnapPlugin {
  /**
   * If this is null:
   *  The next/previous slide will not be reached unless you drag for more than half the slider's width.
   *
   * If this is a number:
   *  Dragging any slide for more than this distance in pixels will slide to the next slide in the desired direction.
   */
  quickSwipeDistance;
  /**
   * Last drag event position
   */
  lastX;
  /**
   * Where the dragging started
   */
  startX;
  constructor(quickSwipeDistance = null) {
    super();
    this.lastX = null;
    this.startX = null;
    this.slider = null;
    this.quickSwipeDistance = quickSwipeDistance;
  }
  /**
   * @inheritDoc
   */
  get id() {
    return "ScrollSnapDraggable";
  }
  /**
   * @override
   */
  enable() {
    this.slider.element.classList.add("-draggable");
    this.slider.addEventListener("mousedown", this.startDragging);
    addEventListener("mouseup", this.stopDragging, { capture: true });
  }
  /**
   * @override
   */
  disable() {
    this.slider.element.classList.remove("-draggable");
    this.slider.removeEventListener("mousedown", this.startDragging);
    removeEventListener("mouseup", this.stopDragging, { capture: true });
    this.lastX = null;
  }
  /**
   * Disable scroll-snapping
   */
  onSlideStopAfterDrag = () => {
    this.slider.element.style.scrollSnapStop = "";
    this.slider.element.style.scrollSnapType = "";
  };
  /**
   * Calculate the target slide after dragging
   */
  getFinalSlide() {
    if (!this.quickSwipeDistance) {
      return this.slider.slide;
    }
    const distance = Math.abs(this.startX - this.lastX);
    const minimumNotReached = this.quickSwipeDistance > distance;
    const halfPointCrossed = distance > this.slider.itemSize / 2;
    if (minimumNotReached || halfPointCrossed) {
      return this.slider.slide;
    }
    if (this.startX < this.lastX) {
      return this.slider.slide - 1;
    }
    return this.slider.slide + 1;
  }
  /**
   * Scroll the slider the appropriate amount of pixels and update the last event position
   */
  mouseMove = (event) => {
    const distance = this.lastX - event.clientX;
    this.lastX = event.clientX;
    requestAnimationFrame(() => {
      this.slider.element.scrollLeft += distance;
    });
  };
  /**
   * Clear disable timeout, set up variables and styles and attach the listener.
   */
  startDragging = (event) => {
    event.preventDefault();
    this.slider.removeEventListener("slide-stop", this.onSlideStopAfterDrag);
    this.startX = this.lastX = event.clientX;
    this.slider.element.style.scrollBehavior = "auto";
    this.slider.element.style.scrollSnapStop = "unset";
    this.slider.element.style.scrollSnapType = "none";
    this.slider.element.classList.add("-dragging");
    const autoplay = this.slider.plugins.get("ScrollSnapAutoplay");
    if (autoplay) {
      autoplay.disable();
    }
    addEventListener("mousemove", this.mouseMove);
  };
  /**
   * Remove listener and clean up the styles.
   * Note: We first restore the smooth behaviour, then manually snap to the current slide.
   * Using a timeout, we then restore the rest of the snap behaviour.
   */
  stopDragging = (event) => {
    if (this.lastX === null) {
      return;
    }
    event.preventDefault();
    const finalSlide = this.getFinalSlide();
    removeEventListener("mousemove", this.mouseMove);
    this.lastX = null;
    this.slider.element.style.scrollBehavior = "";
    this.slider.element.classList.remove("-dragging");
    this.slider.slideTo(finalSlide);
    const autoplay = this.slider.plugins.get("ScrollSnapAutoplay");
    if (autoplay) {
      autoplay.enable();
    }
    requestAnimationFrame(() => {
      const { scrollLeft, offsetWidth, scrollWidth } = this.slider.element;
      if (scrollLeft === 0 || scrollWidth - scrollLeft - offsetWidth === 0) {
        this.onSlideStopAfterDrag();
        return;
      }
      this.slider.addEventListener("slide-stop", this.onSlideStopAfterDrag, { once: true });
    });
  };
}
class ScrollSnapSlider {
  /**
   * Base element of this slider
   */
  element;
  /**
   * additional behaviour
   */
  plugins;
  /**
   * @inheritDoc
   */
  removeEventListener;
  /**
   * @inheritDoc
   */
  addEventListener;
  /**
   * Rounding method used to calculate the current slide (e.g. Math.floor, Math.round, Math.ceil, or totally custom.)
   *
   * @param value - factor indicating th current position (e.g "0" for first slide, "2.5" for third slide and a half)
   * @return f(x) - integer factor indicating the currently 'active' slide.
   */
  roundingMethod;
  /**
   * Timeout delay in milliseconds used to catch the end of scroll events
   */
  scrollTimeout;
  /**
   * Calculated size of a single item
   */
  itemSize;
  /**
   * Computes a single number representing the slides widths.
   * By default, this will use the first slide's <code>offsetWidth</code>.
   * Possible values could be an average of all slides, the min or max values, ...
   *
   * @param slider current slider
   * @param entries resized entries
   * @return integer size of a slide in pixels
   */
  sizingMethod;
  /**
   * Resize observer used to update item size
   */
  resizeObserver;
  /**
   * Timeout ID used to catch the end of scroll events
   */
  scrollTimeoutId;
  /**
   * Active slide's scrollLeft in the containing element
   */
  slideScrollLeft;
  state;
  /**
   * Slider children elements
   */
  slides;
  /**
   * Bind methods and possibly attach listeners.
   */
  constructor(options) {
    Object.assign(this, {
      scrollTimeout: 100,
      roundingMethod: Math.round,
      sizingMethod: (slider) => {
        if (slider.element.firstElementChild && slider.element.firstElementChild.offsetWidth) {
          return slider.element.firstElementChild.offsetWidth;
        } else {
          return 0;
        }
      },
      ...options
    });
    this.scrollTimeoutId = null;
    this.addEventListener = this.element.addEventListener.bind(this.element);
    this.removeEventListener = this.element.removeEventListener.bind(this.element);
    this.plugins = /* @__PURE__ */ new Map();
    this.state = reactive({
      slide: 0,
      slideScrollLeft: void 0
    });
    this.onScroll = this.onScroll.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onScrollEnd = this.onScrollEnd.bind(this);
    this.resizeObserver = new ResizeObserver(this.onResize);
    this.attachListeners();
  }
  /**
   * Extend the Slider's functionality with Plugins
   *
   * @param plugins Plugins to attach
   * @param enabled Whether the plugins are enabled right away
   */
  with(plugins, enabled = true) {
    for (const plugin of plugins) {
      plugin.slider = this;
      this.plugins.set(plugin.id, plugin);
      enabled && plugin.enable();
    }
    return this;
  }
  /**
   * Attach all necessary listeners
   */
  attachListeners() {
    this.addEventListener("scroll", this.onScroll, { passive: true });
    this.resizeObserver.observe(this.element);
    for (const child of this.element.children) {
      this.resizeObserver.observe(child);
    }
  }
  /**
   * Detach all listeners
   */
  detachListeners() {
    this.removeEventListener("scroll", this.onScroll);
    this.scrollTimeoutId && clearTimeout(this.scrollTimeoutId);
    this.resizeObserver.disconnect();
  }
  /**
   * Scroll to a slide by index.
   */
  slideTo(index) {
    if (index === -1) {
      requestAnimationFrame(() => {
        this.element.scrollTo({
          left: this.element.children[0].offsetLeft
        });
        this.state.slide = 0;
      });
    }
    if (this.element.children[index]) {
      requestAnimationFrame(() => {
        this.element.scrollTo({
          left: this.element.children[index].offsetLeft
        });
      });
      this.state.slide = index;
    }
  }
  /**
   * Free resources and listeners, disable plugins
   */
  destroy() {
    this.scrollTimeoutId && clearTimeout(this.scrollTimeoutId);
    this.detachListeners();
    for (const [id, plugin] of this.plugins) {
      plugin.disable();
      plugin.slider = null;
      this.plugins.delete(id);
    }
  }
  /**
   * Updates the computed values
   */
  update() {
    if (this.element.children[this.state.slide]) {
      this.state.slideScrollLeft = this.element.children[this.state.slide].offsetLeft;
    }
  }
  /**
   * Calculate all necessary things and dispatch an event when sliding stops
   */
  onScrollEnd() {
    requestAnimationFrame(() => {
      this.scrollTimeoutId = null;
      this.update();
      this.dispatch("slide-stop", this.state.slide);
    });
  }
  /**
   * This will recompute the <code>itemSize</code>
   * @param entries Optional entries delivered from a ResizeObserver
   */
  onResize(entries) {
    this.itemSize = this.sizingMethod(this, entries);
    this.update();
  }
  /**
   * Dispatches an event on the slider's element
   */
  dispatch(event, detail) {
    return this.element.dispatchEvent(
      new CustomEvent(event, {
        detail
      })
    );
  }
  /**
   * Act when scrolling starts and stops
   */
  onScroll() {
    const slideWidth = this.element.children[0].offsetWidth;
    const newIndex = Math.round(this.element.scrollLeft / slideWidth);
    this.state.slide = newIndex !== -1 ? newIndex : this.state.slide;
    requestAnimationFrame(() => {
      this.scrollTimeoutId && clearTimeout(this.scrollTimeoutId);
      this.scrollTimeoutId = setTimeout(this.onScrollEnd, this.scrollTimeout);
    });
  }
}
export {
  ScrollSnapSlider as S,
  ScrollSnapDraggable as a
};
