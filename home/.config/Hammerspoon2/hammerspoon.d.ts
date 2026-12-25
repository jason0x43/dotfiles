// TypeScript definitions for Hammerspoon 2
// Auto-generated from API documentation
// DO NOT EDIT - Regenerate using: npm run docs:typescript

// ========================================
// Global Types
// ========================================

/**
 * Bridge type for working with colors in JavaScript
 */
declare class HSColor {
    /**
     * Create a color from RGB values
     * @param r Red component (0.0-1.0)
     * @param g Green component (0.0-1.0)
     * @param b Blue component (0.0-1.0)
     * @param a Alpha component (0.0-1.0)
     * @returns An HSColor object
     */
    static rgb(r: number, g: number, b: number, a: number): HSColor;

    /**
     * Create a color from a hex string
     * @param hex Hex string (e.g. "#FF0000", "FF0000", "#F00", or "#FF000080" with alpha)
     * @returns An HSColor object
     */
    static hex(hex: string): HSColor;

    /**
     * Create a color from a named system color
     * @param name Name of the system color (e.g. "red", "blue", "systemBlue")
     * @returns An HSColor object
     */
    static named(name: string): HSColor;

    /**
     * Update this color's value.
     *
     * If this color is bound to a UI element, the canvas re-renders automatically.
     * @param value A hex color string (e.g. "#FF0000"), `"clear"`, or another HSColor object
     */
    set(value: string | HSColor): void;

    /**
     * Returns a plain object containing this color's sRGB components, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with `red`, `green`, `blue` and `alpha` properties, each between 0.0 and 1.0, matching the arguments of `HSColor.rgb()`
     */
    toJSON(): {red: number, green: number, blue: number, alpha: number};

}

/**
 * This is a JavaScript object used to represent macOS fonts. It includes a variety of static methods that can instantiate the various font sizes commonly used with UI elements, and also includes static methods for instantiating the system font at various sizes/weights, or any custom font available on the system.
 */
declare class HSFont {
    /**
     * Body text style
     * @returns An HSFont object
     */
    static body(): HSFont;

    /**
     * Callout text style
     * @returns An HSFont object
     */
    static callout(): HSFont;

    /**
     * Caption text style
     * @returns An HSFont object
     */
    static caption(): HSFont;

    /**
     * Caption2 text style
     * @returns An HSFont object
     */
    static caption2(): HSFont;

    /**
     * Footnote text style
     * @returns An HSFont object
     */
    static footnote(): HSFont;

    /**
     * Headline text style
     * @returns An HSFont object
     */
    static headline(): HSFont;

    /**
     * Large Title text style
     * @returns An HSFont object
     */
    static largeTitle(): HSFont;

    /**
     * Sub-headline text style
     * @returns An HSFont object
     */
    static subheadline(): HSFont;

    /**
     * Title text style
     * @returns An HSFont object
     */
    static title(): HSFont;

    /**
     * Title2 text style
     * @returns An HSFont object
     */
    static title2(): HSFont;

    /**
     * Title3 text style
     * @returns An HSFont object
     */
    static title3(): HSFont;

    /**
     * The system font in a custom size with a choice of weights
     * @param size The font size in points
     * @param weight The font weight as a string (e.g. "ultralight", "thin", "light", "regular", "medium", "semibold", "bold", "heavy", "black").  Defaults to "regular".
     * @returns An HSFont object
     */
    static system(size: number, weight?: string | null): HSFont;

    /**
     * A font present on the system at a given size
     * @param name A string containing the name of the font to instantiate
     * @param size The font size in points
     * @returns An HSFont object
     */
    static custom(name: string, size: number): HSFont;

}

/**
 * Bridge type for working with images in JavaScript
 *
 * HSImage provides a comprehensive API for loading, manipulating, and saving images.
 * It supports various image sources including files, system icons, app bundles, and URLs.
 *
 * ## Loading Images
 *
 * ```javascript
 * // Load from file
 * const img = HSImage.fromPath("/path/to/image.png")
 *
 * // Load system image
 * const icon = HSImage.fromName("NSComputer")
 *
 * // Load app icon
 * const appIcon = HSImage.fromAppBundle("com.apple.Safari")
 *
 * // Load from URL (asynchronous with Promise)
 * HSImage.fromURL("https://example.com/image.png")
 *     .then(image => console.log("Image loaded:", image.size))
 *     .catch(err => console.error("Failed to load image:", err))
 *
 * // Or with async/await
 * async function loadImage() {
 *     const image = await HSImage.fromURL("https://example.com/image.png")
 *     console.log("Image loaded:", image.size)
 * }
 * ```
 *
 * ## Image Manipulation
 *
 * ```javascript
 * const img = HSImage.fromPath("/path/to/image.png")
 *
 * // Get size
 * const size = img.size  // Returns HSSize
 *
 * // Resize image (mutates in place)
 * img.size = new HSSize(100, 100)
 *
 * // Crop image
 * const cropped = img.croppedCopy(new HSRect(10, 10, 50, 50))
 *
 * // Save to file
 * img.saveToFile("/path/to/output.png")
 * ```
 */
declare class HSImage {
    /**
     * Load an image from a file path
     * @param path Path to the image file
     * @returns An HSImage object, or null if the file couldn't be loaded
     */
    static fromPath(path: string): HSImage | null;

    /**
     * Load a system image by name
     * @param name Name of the system image (e.g., "NSComputer", "NSFolder")
     * @returns An HSImage object, or null if the image couldn't be found
     */
    static fromName(name: string): HSImage | null;

    /**
     * Load a system symbol by name
     * @param name Name of the symbol (e.g., "hammer", "questionmark.circle")
     * @returns An HSImage object, or null if the symbol couldn't be found
     */
    static fromSymbol(name: string): HSImage | null;

    /**
     * Load an app's icon by bundle identifier
     * @param bundleID Bundle identifier of the application
     * @param withFallbackSymbol The name of an SF Symbol to use if no bundle image could be loaded. Defaults to questionmark.circle
     * @returns An HSImage object, or null if the app couldn't be found
     */
    static fromAppBundle(bundleID: string, withFallbackSymbol?: string | null): HSImage | null;

    /**
     * Get the icon for a file
     * @param path Path to the file
     * @returns An HSImage object representing the file's icon
     */
    static iconForFile(path: string): HSImage | null;

    /**
     * Get the icon for a file type
     * @param fileType File extension or UTI (e.g., "png", "public.png")
     * @returns An HSImage object representing the file type's icon
     */
    static iconForFileType(fileType: string): HSImage | null;

    /**
     * Load an image from a URL (asynchronous)
     * @param url URL string of the image
     * @returns A Promise that resolves to the loaded image, or rejects on error
     */
    static fromURL(url: string): Promise<HSImage>;

    /**
     * Decode an image from encoded bytes in memory, without going through the disk.
     *
     * This is the counterpart to `toUint8Array()`, accepting a `Uint8Array`, any other typed
     * array, or an `ArrayBuffer` holding PNG, JPEG, TIFF, GIF, BMP, HEIC, or any other format
     * supported by `NSImage`.
     * @param bytes The encoded image bytes
     * @returns An HSImage object, or null if the input isn't a typed array/ArrayBuffer or couldn't be decoded as an image
     */
    static fromUint8Array(bytes: Uint8Array | ArrayBuffer): HSImage | null;

    /**
     * Create a copy of the image
     * @returns A new HSImage copy
     */
    duplicate(): HSImage | null;

    /**
     * Create a cropped copy of the image
     *
     * The crop area is measured from the top left corner of the image, like the frames of screens and windows,
     * so a screen snapshot can be cropped to a window's frame (after subtracting the screen's origin).
     * @param rect HSRect defining the crop area (x, y, w, h), with `y` measured down from the top of the image
     * @returns A new cropped HSImage, or null if the rect falls outside the image bounds
     */
    croppedCopy(rect: HSRect): HSImage | null;

    /**
     * Save the image to a file. The file is written atomically, so anything reading it sees
     * either the previous contents or the complete new image, never a partial write.
     * @param path Destination file path (extension determines format: png, jpg, tiff, bmp, gif)
     * @returns true if saved successfully, false otherwise
     */
    saveToFile(path: string): boolean;

    /**
     * Encode the image and return it as a base64 `data:` URL, without writing anything to disk.
     *
     * This is useful for handing an image to anything that accepts data URLs, such as web views or
     * JSON messages sent to other programs.
     * @param type The image format, case-insensitive: `"png"` (the default), `"jpeg"`/`"jpg"`, `"tiff"`/`"tif"`, `"bmp"` or `"gif"`
     * @returns A string such as `"data:image/png;base64,iVBOR..."`, or null if the format is unknown or the image couldn't be encoded
     */
    toDataURL(type?: string | null): string | null;

    /**
     * Encode the image and return its bytes as a `Uint8Array`, without writing anything to disk.
     *
     * The bytes are the same as `saveToFile()` would write for that format, so they can be sent over
     * a socket, used as an HTTP body, stored in a database, and so on.
     * @param type The image format, case-insensitive: `"png"` (the default), `"jpeg"`/`"jpg"`, `"tiff"`/`"tif"`, `"bmp"` or `"gif"`
     * @returns The encoded image bytes, or null if the format is unknown or the image couldn't be encoded
     */
    toUint8Array(type?: string | null): Uint8Array | null;

    /**
     * Replace this image's content.
     *
     * If this image is bound to a UI element, the canvas re-renders automatically.
     * @param value A file path string (`~` is expanded) or another HSImage object
     */
    set(value: string | HSImage): void;

    /**
     * The size of the image. Setting this resizes the image in place to the exact dimensions.
     */
    size: HSSize;

    /**
     * The name of the image, or null if not set.
     */
    name: string | null;

    /**
     * Whether the image is a template image.
     *
     * Template images are tinted by the system to match the appearance context (e.g. menu bar icons).
     */
    template: boolean;

}

/**
 * This is a JavaScript object used to represent coordinates, or "points", as used in various places throughout Hammerspoon's API, particularly where dealing with positions on a screen. Behind the scenes it is a wrapper for the CGPoint type in Swift/ObjectiveC.
 */
declare class HSPoint {
    /**
     * Create a new HSPoint object
     * @param x A coordinate for this point on the x-axis
     * @param y A coordinate for this point on the y-axis
     */
    constructor(x: number, y: number);

    /**
     * Returns the angle between the positive x axis and this point, treated as a vector
     * @returns A number containing the angle in radians
     */
    angle(): number;

    /**
     * Returns the angle between the positive x axis and the vector from this point to another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A number containing the angle in radians, or 0 if `other` is not an HSPoint or HSRect
     */
    angleTo(other: HSPoint | HSRect): number;

    /**
     * Finds the distance between this point and another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A number containing the distance, or 0 if `other` is not an HSPoint or HSRect
     */
    distance(other: HSPoint | HSRect): number;

    /**
     * Checks if this point is equal to another point
     * @param other An HSPoint to compare against
     * @returns `true` if both points have the same x and y coordinates, otherwise `false`
     */
    equals(other: HSPoint): boolean;

    /**
     * Truncates the coordinates of this point towards negative infinity
     * @returns A new HSPoint with the x and y coordinates floored to the nearest integer
     */
    floor(): HSPoint;

    /**
     * Checks if this point lies inside a given rect
     * @param rect An HSRect to check against
     * @returns `true` if this point lies within the bounds of `rect`, otherwise `false`
     */
    inside(rect: HSRect): boolean;

    /**
     * Moves this point by an offset
     * @param offset An HSPoint (using its x/y), or an HSSize (using its w/h)
     * @returns A new HSPoint moved by the given offset, or an unchanged copy of this point if `offset` is not an HSPoint or HSSize
     */
    move(offset: HSPoint | HSSize): HSPoint;

    /**
     * Normalizes this point, treated as a vector, to a length of 1
     * @returns A new HSPoint with the same direction as this point but a length of 1, or `new HSPoint(0, 0)` if this point has zero length
     */
    normalize(): HSPoint;

    /**
     * Rotates this point counter-clockwise around another point
     * @param aroundPoint The HSPoint to rotate around
     * @param times The number of 90 degree counter-clockwise rotations to perform
     * @returns A new HSPoint containing the rotated coordinates
     */
    rotateCCW(aroundPoint: HSPoint, times: number): HSPoint;

    /**
     * Scales this point, treated as a vector
     * @param factor A number to scale both coordinates uniformly, or an HSSize/HSPoint to scale the x and y coordinates independently
     * @returns A new HSPoint scaled by the given factor, or an unchanged copy of this point if `factor` is not a number, HSSize or HSPoint
     */
    scale(factor: number | HSSize | HSPoint): HSPoint;

    /**
     * Returns the vector from this point to another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A new HSPoint representing the vector, or `new HSPoint(0, 0)` if `other` is not an HSPoint or HSRect
     */
    vector(other: HSPoint | HSRect): HSPoint;

    /**
     * Returns a plain object containing this point's coordinates, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with `x` and `y` properties
     */
    toJSON(): {x: number, y: number};

    /**
     * A coordinate for the x-axis position of this point
     */
    x: number;

    /**
     * A coordinate for the y-axis position of this point
     */
    y: number;

}

/**
 * This is a JavaScript object used to represent a rectangle, as used in various places throughout Hammerspoon's API, particularly where dealing with portions of a display. Behind the scenes it is a wrapper for the CGRect type in Swift/ObjectiveC.
 */
declare class HSRect {
    /**
     * Create a new HSRect object
     * @param x The x-axis coordinate of the top-left corner
     * @param y The y-axis coordinate of the top-left corner
     * @param w The width of the rectangle
     * @param h The height of the rectangle
     */
    constructor(x: number, y: number, w: number, h: number);

    /**
     * Returns the angle between the positive x axis and the vector from this rect's center to another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A number containing the angle in radians, or 0 if `other` is not an HSPoint or HSRect
     */
    angleTo(other: HSPoint | HSRect): number;

    /**
     * Finds the distance between this rect's center and another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A number containing the distance, or 0 if `other` is not an HSPoint or HSRect
     */
    distance(other: HSPoint | HSRect): number;

    /**
     * Checks if this rect is equal to another rect
     * @param other An HSRect to compare against
     * @returns `true` if both rects have the same origin and size, otherwise `false`
     */
    equals(other: HSRect): boolean;

    /**
     * Ensures this rect is fully inside `bounds`, scaling it down (preserving aspect ratio) if it's larger, and moving it if necessary
     * @param bounds An HSRect describing the bounds to fit within
     * @returns A new HSRect that fits fully inside `bounds`
     */
    fit(bounds: HSRect): HSRect;

    /**
     * Truncates the origin and size of this rect towards negative infinity
     * @returns A new HSRect with the x, y, w and h values floored to the nearest integer
     */
    floor(): HSRect;

    /**
     * Converts a unit rect (coordinates and dimensions between 0 and 1) within a given frame into absolute coordinates
     * @param frame An HSRect describing the frame this unit rect is relative to
     * @returns A new HSRect with coordinates and dimensions converted from the 0-1 range into absolute values within `frame`
     */
    fromUnitRect(frame: HSRect): HSRect;

    /**
     * Checks if this rect lies fully inside another rect
     * @param rect An HSRect to check against
     * @returns `true` if this rect lies fully within the bounds of `rect`, otherwise `false`
     */
    inside(rect: HSRect): boolean;

    /**
     * Returns the intersection of this rect and another rect
     * @param rect An HSRect to intersect with
     * @returns A new HSRect describing the overlapping area, or a zero-sized HSRect if they don't overlap
     */
    intersect(rect: HSRect): HSRect;

    /**
     * Moves this rect by an offset
     * @param offset An HSPoint (using its x/y), or an HSSize (using its w/h)
     * @returns A new HSRect moved by the given offset, or an unchanged copy of this rect if `offset` is not an HSPoint or HSSize
     */
    move(offset: HSPoint | HSSize): HSRect;

    /**
     * Scales the size of this rect, keeping its center constant
     * @param factor A number to scale both dimensions uniformly, or an HSSize/HSPoint to scale the width and height independently
     * @returns A new HSRect scaled by the given factor, or an unchanged copy of this rect if `factor` is not a positive number, HSSize or HSPoint
     */
    scale(factor: number | HSSize | HSPoint): HSRect;

    /**
     * Converts this rect into a unit rect (coordinates and dimensions between 0 and 1) within a given frame
     * @param frame An HSRect describing the frame this rect is relative to
     * @returns A new HSRect with coordinates and dimensions normalized to the 0-1 range within `frame`
     */
    toUnitRect(frame: HSRect): HSRect;

    /**
     * Returns the smallest rect that encloses both this rect and another rect
     * @param rect An HSRect to union with
     * @returns A new HSRect that fully encloses both rects
     */
    union(rect: HSRect): HSRect;

    /**
     * Returns the vector from this rect's center to another point or rect's center
     * @param other An HSPoint, or an HSRect (whose center will be used)
     * @returns A new HSPoint representing the vector, or `new HSPoint(0, 0)` if `other` is not an HSPoint or HSRect
     */
    vector(other: HSPoint | HSRect): HSPoint;

    /**
     * Returns a plain object containing this rect's origin and size, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with `x`, `y`, `w` and `h` properties
     */
    toJSON(): {x: number, y: number, w: number, h: number};

    /**
     * An x-axis coordinate for the top-left point of the rectangle
     */
    x: number;

    /**
     * A y-axis coordinate for the top-left point of the rectangle
     */
    y: number;

    /**
     * The width of the rectangle
     */
    w: number;

    /**
     * The height of the rectangle
     */
    h: number;

    /**
     * The "origin" of the rectangle, ie the coordinates of its top left corner, as an HSPoint object
     */
    origin: HSPoint;

    /**
     * The size of the rectangle, ie its width and height, as an HSSize object
     */
    size: HSSize;

}

/**
 * This is a JavaScript object used to represent the size of a rectangle, as used in various places throughout Hammerspoon's API, particularly where dealing with portions of a display. Behind the scenes it is a wrapper for the CGSize type in Swift/ObjectiveC.
 */
declare class HSSize {
    /**
     * Create a new HSSize object
     * @param w The width of the rectangle
     * @param h The height of the rectangle
     */
    constructor(w: number, h: number);

    /**
     * Returns the angle between the positive x axis and this size, treated as a vector of (w, h)
     * @returns A number containing the angle in radians
     */
    angle(): number;

    /**
     * Checks if this size is equal to another size
     * @param other An HSSize to compare against
     * @returns `true` if both sizes have the same width and height, otherwise `false`
     */
    equals(other: HSSize): boolean;

    /**
     * Truncates the width and height of this size towards negative infinity
     * @returns A new HSSize with the w and h values floored to the nearest integer
     */
    floor(): HSSize;

    /**
     * Scales this size
     * @param factor A number to scale both dimensions uniformly, or an HSSize/HSPoint to scale the width and height independently
     * @returns A new HSSize scaled by the given factor, or an unchanged copy of this size if `factor` is not a number, HSSize or HSPoint
     */
    scale(factor: number | HSSize | HSPoint): HSSize;

    /**
     * Returns a plain object containing this size's dimensions, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with `w` and `h` properties
     */
    toJSON(): {w: number, h: number};

    /**
     * The width of the rectangle
     */
    w: number;

    /**
     * The height of the rectangle
     */
    h: number;

}

/**
 * A reactive string container. Pass to `.text()` to get automatic
 * re-renders when `.set()` is called from JavaScript.
 */
declare class HSString {
    /**
     * Update the string value, triggering a re-render if bound to a UI element
     * @param newValue The new string
     */
    set(newValue: string): void;

    /**
     * The current string value
     */
    readonly value: string;

}

/**
 * Bridge type for working with video playback in JavaScript
 *
 * HSVideo wraps an `AVQueuePlayer` and can be embedded in an `hs.ui.window` via `.video()`,
 * or driven entirely from JavaScript with `play()`, `pause()`, `seek()`, `loop()`, and `volume`.
 *
 * ## Loading Video
 *
 * Each entry may be a local file path (`~` is expanded) or a remote URL string. Multiple
 * entries are queued and play back to back, in order.
 *
 * ```javascript
 * // A single local file
 * const clip = HSVideo.fromURLs(["~/Movies/clip.mp4"])
 *
 * // A playlist mixing a local file and a remote stream
 * const playlist = HSVideo.fromURLs(["~/Movies/intro.mp4", "https://example.com/video.mp4"])
 * ```
 *
 * ## Playback Control
 *
 * ```javascript
 * const clip = HSVideo.fromURLs(["~/Movies/clip.mp4"])
 * clip.volume = 0.5
 * clip.loop(true)
 * clip.play()
 * // ... later ...
 * clip.seek(30)
 * clip.pause()
 * ```
 *
 * ## Looping
 *
 * Gapless looping (via `AVPlayerLooper`) is only supported when the playlist contains a
 * single URL. Calling `loop(true)` on a multi-URL playlist has no effect (the playlist just
 * plays through once) and logs a warning.
 */
declare class HSVideo {
    /**
     * Load a playlist of videos to play back to back, in order
     * @param urls Each entry is a local file path (`~` is expanded) or a remote URL string
     * @returns An HSVideo object, or null if the list is empty or an entry couldn't be resolved
     */
    static fromURLs(urls: string[]): HSVideo | null;

    /**
     * Start (or resume) playback
     * @returns Self for chaining
     */
    play(): HSVideo;

    /**
     * Pause playback
     * @returns Self for chaining
     */
    pause(): HSVideo;

    /**
     * Seek to a specific position
     * @param seconds The position to seek to, in seconds
     * @returns Self for chaining
     */
    seek(seconds: number): HSVideo;

    /**
     * Enable or disable gapless looping
     *
     * Only supported when this HSVideo was created from a single-URL playlist. Enabling
     * loop on a multi-URL playlist has no effect and logs a warning.
     * @param enabled Pass `true` to loop playback indefinitely
     * @returns Self for chaining
     */
    loop(enabled: boolean): HSVideo;

    /**
     * The playback volume, from 0.0 (silent) to 1.0 (full volume)
     */
    volume: number;

}

// ========================================
// Modules
// ========================================

/**
 * These functions are provided to maintain convenience with the console.log() function present in many JavaScript instances.
 */
declare namespace console {
    /**
     * Log a value to the Hammerspoon Log Window
     *
     * Accepts any number of values, which are space-separated in the log output. Non-string
     * values (objects, arrays, errors, etc.) are formatted the way Node's `util.inspect` would
     * render them.
     * @param values A value to log
     */
    function log(...values: any[]): void;

    /**
     * Log an error to the Hammerspoon Log Window
     *
     * Accepts any number of values; see ``log(_:)`` for formatting details.
     * @param values A value to log
     */
    function error(...values: any[]): void;

    /**
     * Log a warning to the Hammerspoon Log WIndow
     *
     * Accepts any number of values; see ``log(_:)`` for formatting details.
     * @param values A value to log
     */
    function warn(...values: any[]): void;

    /**
     * Log an informational message to the Hammerspoon Log Window
     *
     * Accepts any number of values; see ``log(_:)`` for formatting details.
     * @param values A value to log
     */
    function info(...values: any[]): void;

    /**
     * Log a debug message to the Hammerspoon Log Window
     *
     * Accepts any number of values; see ``log(_:)`` for formatting details.
     * @param values A value to log
     */
    function debug(...values: any[]): void;

}

/**
 * Root Hammerspoon namespace
 */
declare namespace hs {
    /**
     * Destroy the current JavaScript runtime and start a new one, loading all configuration from disk again
     */
    function reload(): void;

    /**
     * Force garbage collection of JavaScript objects that no longer have any references
     * @remarks This uses private macOS API
     */
    function collectGarbage(): void;

    /**
     * Get every object that is currently active: running tasks, scheduled timers, started
     * watchers and so on. An active object keeps running, and its callbacks keep being called,
     * until it finishes or you stop it, whether or not you kept a reference to it. Use this to
     * find something you started and lost track of.
     * @returns The active objects
     */
    function activeObjects(): any[];

    /**
     * Open the Hammerspoon Console window
     */
    function openConsole(): void;

    /**
     * Close the Hammerspoon Console window
     */
    function closeConsole(): void;

    /**
     * Clear the Hammerspoon Console log
     */
    function clearConsole(): void;

    /**
     * Check for a newer version of Hammerspoon 2, the same as choosing "Check for Updates…" from its
     * menu. If there is one, a window offers to install it. This is useful when Hammerspoon 2 is
     * hidden from both the Dock and the menu bar, so that menu can't be reached.
     * @returns true if the check started, false if it couldn't start, e.g. because a check is already in progress
     */
    function checkForUpdates(): boolean;

    /**
     * Get the messages currently in the Hammerspoon Console, oldest first. This is the same history
     * the Console window shows, so it's limited by the "Console history length" setting (which
     * applies to each level separately), and `hs.clearConsole()` empties it.
     * @remarks Messages reach the Console asynchronously, so one logged moments ago, including
     * @param options Which messages to get
     * @returns The matching messages, oldest first
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function consoleHistory(options?: {
        /** Only get messages at this level or above, e.g. `"warning"` for warnings and errors (and `"javascript"` messages, which count as the highest level). Defaults to every level */
        minimumLevel?: "garbage" | "debug" | "info" | "warning" | "error" | "javascript";
        /** Only get messages that contain this text, ignoring case */
        search?: string;
        /** Only get messages whose `sequence` is higher than this */
        since?: number;
    } | null): {
        /** A number that's higher for each newer message. Pass the last one you've seen as `since` to get only the messages logged after it */
        sequence: number;
        /** When the message was logged */
        date: Date;
        /** The message's level, where `"javascript"` is for `console.log()` and friends */
        level: "garbage" | "debug" | "info" | "warning" | "error" | "javascript";
        /** The message's text */
        message: string;
    }[];

    /**
     * Called when Hammerspoon 2 is launched again while it's already
     * running (e.g. from Finder, Spotlight or `open -a`), or when its Dock icon is clicked, or null
     * to remove it. It's only called when Settings → Advanced → "When launched while running" is
     * set to "Call hs.onRelaunch". If it's set to that and no callback is set (for example because
     * your config failed to load), the Console is shown instead, so you can always get back to it.
     */
    let onRelaunch: (() => void) | null;

    /**
     * Called when a file or folder is opened with Hammerspoon 2,
     * e.g. by dropping it on the Dock icon, choosing Hammerspoon 2 from Finder's "Open With" menu,
     * or `open -a "Hammerspoon 2" file.txt`, or null to remove it. It's called once for each item,
     * with its path. Spoons (`.spoon2` files) are installed rather than passed to it, unless
     * "Install Spoons when opened" is turned off in the Advanced tab of Settings.
     * Items opened before your config has loaded (for example, the one that launched
     * Hammerspoon 2) are passed to it once your config has loaded.
     */
    let onOpenFile: ((path: string) => void) | null;

    /**
     * Called just before your config is torn down,
     * or null to remove it. `reason` is `"reload"` when your config is being reloaded (including
     * by relaunching Hammerspoon 2, if Settings → Advanced → "Relaunch on reload" is on), or
     * `"quit"` when Hammerspoon 2 is quitting. Use it to undo anything that would outlast your
     * config, such as a system setting you changed, or to save state.
     *
     * It's called before anything is shut down, so every module still works, and before the
     * `shutdown()` of any Spoons you've loaded (see the Spoons guide). It must finish its work
     * before it returns: your config is torn down straight afterwards, so timers, Promises and
     * callbacks it starts never complete. An exception it throws is logged, and doesn't stop
     * the teardown. Calling `hs.reload()` from it does nothing.
     *
     * Processes started with `hs.task` are terminated straight after this callback and the
     * Spoons' `shutdown()` return. To run a command to completion, wait for it with
     * `task.blockUntilExit(seconds)`, which gives up after the time you give it.
     *
     * This replaces Hammerspoon 1's `hs.shutdownCallback`.
     */
    let onShutdown: ((reason: "reload" | "quit") => void) | null;

    /**
     * How long, in seconds, an Accessibility request waits for an application to
     * answer before giving up, or 0 for the macOS default (about 6 seconds). This affects
     * everything that uses Accessibility, e.g. `hs.window`, `hs.application`, `hs.ax` and
     * `hs.windowfilter`.
     *
     * A shorter timeout keeps Hammerspoon 2 responsive when an application is hung or slow,
     * but a request to a busy application may then fail when it would have succeeded.
     *
     * Code that asks many applications for things at once, such as `hs.window.allWindows()` and
     * `hs.windowfilter`, always waits at most 0.25 seconds, so one hung application can't stall
     * it. A shorter timeout set here applies to it too.
     *
     * This goes back to 0 when your config is reloaded, so set it in your config.
     */
    let accessibilityTimeout: number;

}

/**
 * Module for accessing information about the Hammerspoon application itself
 */
interface HSAppinfoModule {
    /**
     * Whether this Hammerspoon 2 is at least a given version, so code that relies on a change
     * made in a particular release can check for it.
     *
     * Versions are compared as Semantic Versioning orders them, not as strings: `1.0.0-beta.9`
     * comes before `1.0.0-beta.10`, which comes before `1.0.0-rc.1` and then `1.0.0`. One to three
     * numbers may be given, and missing ones count as zero, so `"1.2"` is the same as `"1.2.0"`.
     * A copy of Hammerspoon 2 built from source has the version of the last release before it.
     * @param version A version such as `"1.0.0"` or `"1.0.0-beta.4"`
     * @returns true if this Hammerspoon 2's version (`hs.appinfo.version`) is the same as or newer than `version`
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    versionAtLeast(version: string): boolean;

    /**
     * The application's internal name (e.g., "Hammerspoon 2")
     */
    readonly appName: string;

    /**
     * The application's display name shown to users
     */
    readonly displayName: string;

    /**
     * The application's version string (e.g., "2.0.0")
     */
    readonly version: string;

    /**
     * The application's build number
     */
    readonly build: string;

    /**
     * The minimum macOS version required to run this application
     */
    readonly minimumOSVersion: string;

    /**
     * The copyright notice for this application
     */
    readonly copyrightNotice: string;

    /**
     * The application's bundle identifier (e.g., "com.hammerspoon.Hammerspoon-2")
     */
    readonly bundleIdentifier: string;

    /**
     * The filesystem path to the application bundle
     */
    readonly bundlePath: string;

    /**
     * The filesystem path to the application's resource directory
     */
    readonly resourcePath: string;

    /**
     * The filesystem path to the main Hammerspoon 2 configuration file
     */
    readonly configPath: string;

    /**
     * The filesystem path to the directory Hammerspoon 2 loaded its config from
     */
    readonly configDir: string;

    /**
     * The user-assigned name of this Mac, as shown in System Settings > Sharing
     */
    readonly machineName: string;

    /**
     * Hammerspoon 2's Process Identifier (PID)
     */
    readonly pid: number;

    /**
     * The command-line arguments Hammerspoon 2 was launched with
     */
    readonly arguments: string[];

    /**
     * The environment variables Hammerspoon 2 was launched with
     */
    readonly environment: Record<string, string>;

    /**
     * The version of macOS Hammerspoon 2 is currently running on (e.g., "Version 26.5.2 (Build 25F84)")
     */
    readonly osVersion: string;

    /**
     * The version of macOS Hammerspoon 2 is currently running on, broken into its numeric components
     *
     * Keys: `major`, `minor`, `patch`.
     */
    readonly osVersionParts: Record<string, number>;

}

declare namespace hs {
    /**
     * Module for accessing information about the Hammerspoon application itself
     */
    const appinfo: HSAppinfoModule;
}

/**
 * Module for interacting with applications
 */
declare namespace hs.application {
    /**
     * Fetch all running applications
     *
     * Hammerspoon 2's own helper processes (such as the one `hs.osascript` uses) are left out,
     * since they aren't applications you can interact with and don't answer Accessibility requests.
     * @returns An array of all currently running applications
     */
    function runningApplications(): HSApplication[];

    /**
     * Fetch the first running application that matches a name
     *
     * Like `runningApplications()`, this never matches Hammerspoon 2's own helper processes.
     * @param name The application name to search for
     * @returns The first matching application, or nil if none matched
     */
    function matchingName(name: string): HSApplication | null;

    /**
     * Fetch the first running application that matches a Bundle ID
     * @param bundleID The identifier to search for
     * @returns The first matching application, or nil if none matched
     */
    function matchingBundleID(bundleID: string): HSApplication | null;

    /**
     * Fetch the running application that matches a POSIX PID
     * @param pid The PID to search for
     * @returns The matching application, or nil if none matched
     */
    function fromPID(pid: number): HSApplication | null;

    /**
     * Fetch the currently focused application
     * @returns The matching application, or nil if none matched
     */
    function frontmost(): HSApplication | null;

    /**
     * Fetch the application which currently owns the menu bar
     * @returns The matching application, or nil if none matched
     */
    function menuBarOwner(): HSApplication | null;

    /**
     * Fetch the filesystem path for an application
     * @param bundleID The application bundle identifier to search for (e.g. "com.apple.Safari")
     * @returns The application's filesystem path, or nil if it was not found
     */
    function pathForBundleID(bundleID: string): string | null;

    /**
     * Fetch filesystem paths for an application
     * @param bundleID The application bundle identifier to search for (e.g. "com.apple.Safari")
     * @returns An array of strings containing any filesystem paths that were found
     */
    function pathsForBundleID(bundleID: string): string[];

    /**
     * Fetch filesystem path for an application able to open a given file type
     * @param fileType The file type to search for. This can be a UTType identifier, a MIME type, or a filename extension
     * @returns The path to an application for the given filetype, or il if none were found
     */
    function pathForFileType(fileType: string): string | null;

    /**
     * Fetch filesystem paths for applications able to open a given file type
     * @param fileType The file type to search for. This can be a UTType identifier, a MIME type, or a filename extension
     * @returns An array of strings containing the filesystem paths for any applications that were found
     */
    function pathsForFileType(fileType: string): string[];

    /**
     * Launch an application, or give it focus if it's already running
     * @param bundleID A bundle identifier for the app to launch/focus (e.g. "com.apple.Safari")
     * @returns A Promise that resolves to true if successful, false otherwise
     */
    function launchOrFocus(bundleID: string): Promise<boolean>;

    /**
     * Register a listener for application events.
     *
     * Events are reported for every application that isn't background-only, including agents
     * (applications with no Dock icon, whose `kind` is "accessory"). A background-only application
     * is reported once it changes its activation policy (`didChangeActivationPolicy`), and like any
     * other from then on. Since it was already running, that change is not reported as a launch.
     * @param event The event to listen for
     * @param listener Called when a matching application event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSApplicationEvent, listener: (app: HSApplication | null) => void): void;

    /**
     * Remove a previously registered application event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSApplicationEvent, listener: (app: HSApplication | null) => void): void;

    /**
     * Register a listener that fires at most once for an application event.
     * @param event The event to listen for
     * @param listener Called the next time a matching event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSApplicationEvent, listener: (app: HSApplication | null) => void): void;

}

/**
 * Object representing an application. You should not instantiate this directly in JavaScript, but rather, use the methods from hs.application which will return appropriate HSApplication objects.
 */
declare class HSApplication {
    /**
     * Terminate the application
     * @returns True if the application was terminated, otherwise false
     */
    kill(): boolean;

    /**
     * Force-terminate the application
     * @returns True if the application was force-terminated, otherwise false
     */
    kill9(): boolean;

    /**
     * The application's HSAXElement object, for use with the hs.ax APIs
     * @returns An HSAXElement object, or nil if it could not be obtained
     */
    axElement(): HSAXElement | null;

    /**
     * Bring this application to the foreground
     *
     * If the application has a focused window, that window is made the main window and only it is
     * brought forward (unless `allWindows` is true). This works even when Hammerspoon is not the
     * active application, e.g. from a hotkey callback.
     * @param allWindows Pass true to raise all application windows. Defaults to false.
     * @returns true if the application was activated, false if macOS refused
     */
    activate(allWindows?: boolean): boolean;

    /**
     * Make this application the frontmost application
     *
     * Unlike `activate()`, this does not change which of the application's windows is the main
     * window; whichever window is currently the application's main window is the one that comes forward.
     * @param allWindows Pass true to raise all application windows, rather than just the main window. Defaults to false.
     * @returns true if the application was made frontmost, false if macOS refused
     */
    setFrontmost(allWindows?: boolean): boolean;

    /**
     * Hide this application and all its windows
     */
    hide(): void;

    /**
     * Unhide this application
     */
    unhide(): void;

    /**
     * Get the full menu structure of this application
     * @remarks This traverses the accessibility hierarchy and may be slow for apps with large menus.
     * @returns The application's menu bar menus, or null if unavailable
     */
    getMenuItems(): HSApplicationMenu[] | null;

    /**
     * Find a menu item by searching all menus for a matching title (case-insensitive)
     * @param name The menu item title to search for
     * @returns The menu item, or null if not found
     */
    findMenuItemByName(name: string): {
        /** The item's title */
        title: string;
        /** Whether the item can be chosen */
        enabled: boolean;
    } | null;

    /**
     * Find a menu item by following a hierarchical path of titles
     * @param path An array of menu titles forming a path from the top-level menu to the item, e.g. ["Edit", "Select All"]
     * @returns The menu item, or null if not found
     */
    findMenuItemByPath(path: string[]): {
        /** The item's title */
        title: string;
        /** Whether the item can be chosen */
        enabled: boolean;
    } | null;

    /**
     * Click a menu item found by searching all menus for a matching title (case-insensitive)
     * @param name The menu item title to search for
     * @returns true if the menu item was found and clicked, false otherwise
     */
    selectMenuItemByName(name: string): boolean;

    /**
     * Click a menu item found by following a hierarchical path of titles
     * @param path An array of menu titles forming a path from the top-level menu to the item, e.g. ["File", "New Window"]
     * @returns true if the menu item was found and clicked, false otherwise
     */
    selectMenuItemByPath(path: string[]): boolean;

    /**
     * Find windows whose title contains the given string (case-insensitive)
     * @param pattern A string to search for in window titles
     * @returns An array of matching HSWindow objects
     */
    findWindow(pattern: string): HSWindow[];

    /**
     * Get the first window with exactly the given title
     * @param title The exact window title to search for
     * @returns The matching HSWindow, or null if not found
     */
    getWindow(title: string): HSWindow | null;

    /**
     * Returns a plain object describing this application, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object describing the application
     */
    toJSON(): {
        /** The POSIX process identifier */
        pid: number;
        /** The bundle identifier */
        bundleID: string | null;
        /** The application's name */
        name: string | null;
        /** The path to the application's bundle */
        bundlePath: string | null;
        /** The kind of application, as for `kind` */
        kind: "standard" | "accessory" | "background" | "unknown";
        /** Whether the application is still running */
        isRunning: boolean;
        /** Whether the application is frontmost */
        isActive: boolean;
        /** Whether the application is hidden */
        isHidden: boolean;
    };

    /**
     * POSIX Process Identifier
     */
    readonly pid: number;

    /**
     * Bundle Identifier (e.g. com.apple.Safari)
     */
    readonly bundleID: string | null;

    /**
     * The application's name
     */
    readonly name: string | null;

    /**
     * Location of the application on disk
     */
    readonly bundlePath: string | null;

    /**
     * Is the application hidden
     */
    isHidden: boolean;

    /**
     * Is the application focused
     */
    readonly isActive: boolean;

    /**
     * The main window of this application, or nil if there is no main window
     */
    readonly mainWindow: HSWindow | null;

    /**
     * The focused window of this application, or nil if there is no focused window
     */
    readonly focusedWindow: HSWindow | null;

    /**
     * All windows of this application, including windows in native fullscreen and on other Spaces
     * (with the limitation described in `hs.window.allWindows()`)
     */
    readonly allWindows: HSWindow[];

    /**
     * All visible (ie non-hidden) windows of this application
     */
    readonly visibleWindows: HSWindow[];

    /**
     * Whether the application process is still running
     */
    readonly isRunning: boolean;

    /**
     * The kind of application: "standard" (regular dock app), "accessory" (no dock), or "background" (agent)
     */
    readonly kind: string;

}

/**
 * One of an application's menu bar menus
 */
interface HSApplicationMenu {
    /** The menu's title, e.g. `"File"` */
    title: string;
    /** The items in the menu. Absent if the menu couldn't be read */
    items?: HSApplicationMenuItem[];
}

/**
 * An item in one of an application's menus
 */
interface HSApplicationMenuItem {
    /** The item's title, or `"-"` for a separator */
    title: string;
    /** Whether the item can be chosen. Absent for a separator */
    enabled?: boolean;
    /** `true` if the item is a separator line */
    isSeparator?: boolean;
    /** The items in the item's submenu, if it has one */
    items?: HSApplicationMenuItem[];
}

/**
 * An event name for `hs.application.on()`, `hs.application.off()` and `hs.application.once()`
 *
 * - `"willLaunch"`: An application is about to launch
 * - `"didLaunch"`: An application finished launching
 * - `"didTerminate"`: An application quit
 * - `"didHide"`: An application was hidden
 * - `"didUnhide"`: An application was unhidden
 * - `"didActivate"`: An application became the frontmost application
 * - `"didDeactivate"`: An application stopped being the frontmost application
 * - `"didChangeActivationPolicy"`: An application's activation policy (its `kind`) changed
 */
type HSApplicationEvent = "willLaunch" | "didLaunch" | "didTerminate" | "didHide" | "didUnhide" | "didActivate" | "didDeactivate" | "didChangeActivationPolicy";

/**
 * Module for discovering and controlling audio devices.
 *
 * ## Finding devices
 *
 * ```javascript
 * const all = hs.audiodevice.all();
 * const out = hs.audiodevice.defaultOutputDevice();
 * const mic = hs.audiodevice.defaultInputDevice();
 * ```
 *
 * ## Selecting a device
 *
 * ```javascript
 * const usb = hs.audiodevice.findDeviceByName("USB Audio CODEC");
 * if (usb) usb.setDefaultOutputDevice();
 * ```
 *
 * ## Watching for system-level changes
 *
 * Available events: `"dOut"` (default output changed), `"dIn"` (default input changed),
 * `"dSErr"` (default alert sound device changed), `"dev+"` (a device was added), `"dev-"`
 * (a device was removed). `"dOut"`, `"dIn"` and `"dSErr"` listeners receive the new default
 * device (or `null` if there is none), `"dev+"` listeners the added device, and `"dev-"`
 * listeners an `{id, uid, name}` object describing the removed device, which can no longer
 * be used.
 *
 * ```javascript
 * var fn = function(device) { console.log("Default output is now " + (device ? device.name : "none")) };
 * hs.audiodevice.on("dOut", fn);
 * // later…
 * hs.audiodevice.off("dOut", fn);
 * ```
 */
declare namespace hs.audiodevice {
    /**
     * All audio devices attached to the system.
     * @returns An array of HSAudioDevice objects
     */
    function all(): HSAudioDevice[];

    /**
     * All audio devices that have at least one output stream.
     * @returns An array of HSAudioDevice objects
     */
    function allOutputDevices(): HSAudioDevice[];

    /**
     * All audio devices that have at least one input stream.
     * @returns An array of HSAudioDevice objects
     */
    function allInputDevices(): HSAudioDevice[];

    /**
     * The current system default output device.
     * @returns An HSAudioDevice, or null if none is set
     */
    function defaultOutputDevice(): HSAudioDevice | null;

    /**
     * The current system default input device.
     * @returns An HSAudioDevice, or null if none is set
     */
    function defaultInputDevice(): HSAudioDevice | null;

    /**
     * The current system alert sound device.
     * @returns An HSAudioDevice, or null if none is set
     */
    function defaultEffectDevice(): HSAudioDevice | null;

    /**
     * Find the first audio device whose name matches the given string.
     * @param name The device name to search for
     * @returns An HSAudioDevice if found, null otherwise
     */
    function findDeviceByName(name: string): HSAudioDevice | null;

    /**
     * Find the audio device with the given unique identifier.
     * @param uid The device UID to search for
     * @returns An HSAudioDevice if found, null otherwise
     */
    function findDeviceByUID(uid: string): HSAudioDevice | null;

    /**
     * Register a listener for a named system-level audio configuration event.
     * @param event The event to listen for
     * @param listener Called when the event occurs. For `"dOut"`, `"dIn"` and `"dSErr"` it is passed the new default device (or `null` if there is none), for `"dev+"` the device that was added, and for `"dev-"` an `{id, uid, name}` object describing the device that was removed (it can no longer be used)
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSAudioDeviceEvent, listener: (device: HSAudioDevice | {id: number, uid: string, name: string} | null) => void): void;

    /**
     * Remove a previously registered system-level audio event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSAudioDeviceEvent, listener: (device: HSAudioDevice | {id: number, uid: string, name: string} | null) => void): void;

    /**
     * Register a listener that fires at most once for a system-level audio configuration event.
     * @param event The event to listen for
     * @param listener Called the next time a matching event occurs, then automatically removed. Passed the same value as for `on()`
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSAudioDeviceEvent, listener: (device: HSAudioDevice | {id: number, uid: string, name: string} | null) => void): void;

}

/**
 * An audio device attached to the system.
 *
 * Obtain instances via ``hs.audiodevice`` module methods — do not instantiate directly.
 *
 * ## Getting and setting volume
 *
 * ```javascript
 * const dev = hs.audiodevice.defaultOutputDevice();
 * if (dev) {
 *     console.log(dev.volume);    // 0.0 – 1.0, or null
 *     dev.volume = 0.5;
 * }
 * ```
 *
 * ## Watching for changes
 *
 * ```javascript
 * const dev = hs.audiodevice.defaultOutputDevice();
 * if (dev) {
 *     var fn = function(volume) { console.log("Output volume changed to " + volume); };
 *     dev.on('vmout', fn);
 *     // later…
 *     dev.off('vmout', fn);
 * }
 * ```
 */
declare class HSAudioDevice {
    /**
     * The current output data source as `{ id, name }`, or `null` if unavailable.
     * @returns The current output data source, or null if unavailable
     */
    currentOutputDataSource(): {
        /** The data source's ID, for `setCurrentOutputDataSource()` */
        id: number;
        /** The data source's name */
        name: string;
    } | null;

    /**
     * The current input data source as `{ id, name }`, or `null` if unavailable.
     * @returns The current input data source, or null if unavailable
     */
    currentInputDataSource(): {
        /** The data source's ID, for `setCurrentInputDataSource()` */
        id: number;
        /** The data source's name */
        name: string;
    } | null;

    /**
     * All available output data sources as an array of `{ id, name }` objects.
     * @returns The available output data sources
     */
    outputDataSources(): {
        /** The data source's ID, for `setCurrentOutputDataSource()` */
        id: number;
        /** The data source's name */
        name: string;
    }[];

    /**
     * All available input data sources as an array of `{ id, name }` objects.
     * @returns The available input data sources
     */
    inputDataSources(): {
        /** The data source's ID, for `setCurrentInputDataSource()` */
        id: number;
        /** The data source's name */
        name: string;
    }[];

    /**
     * Select an output data source by its numeric ID.
     * @param sourceID The `id` value from ``outputDataSources()``
     * @returns `true` on success
     */
    setCurrentOutputDataSource(sourceID: number): boolean;

    /**
     * Select an input data source by its numeric ID.
     * @param sourceID The `id` value from ``inputDataSources()``
     * @returns `true` on success
     */
    setCurrentInputDataSource(sourceID: number): boolean;

    /**
     * Make this device the system default output device.
     * @returns `true` on success
     */
    setDefaultOutputDevice(): boolean;

    /**
     * Make this device the system default input device.
     * @returns `true` on success
     */
    setDefaultInputDevice(): boolean;

    /**
     * Make this device the system alert sound (effect) device.
     * @returns `true` on success
     */
    setDefaultEffectDevice(): boolean;

    /**
     * Register a listener for a named per-device property-change event.
     *
     * Available events:
     * - `"vmout"` — output volume changed. The listener receives the new ``volume``.
     * - `"vmin"` — input volume changed. The listener receives the new ``inputVolume``.
     * - `"mout"` — output mute state changed. The listener receives the new ``muted`` value.
     * - `"min"` — input mute state changed. The listener receives the new ``inputMuted`` value.
     * - `"rate"` — sample rate changed. The listener receives the new ``sampleRate``.
     * - `"dsout"` — output data source changed. The listener receives the new
     *   ``currentOutputDataSource()``.
     * - `"dsin"` — input data source changed. The listener receives the new
     *   ``currentInputDataSource()``.
     * - `"balance"` — output stereo balance changed. The listener receives the new ``balance``.
     * - `"inUse"` — the device started or stopped being used by any process. The listener
     *   receives the new ``isInUse`` value.
     * - `"jack"` — a jack (e.g. headphones) was connected or disconnected. The listener
     *   receives the new ``jackConnected`` value.
     * - `"config"` — the device's configuration changed (e.g. its streams or channel layout);
     *   any properties you have cached for it may be stale. The listener receives nothing.
     *
     * The value is read when the listener is called, and is `null` if the device can't
     * report it. `"inUse"` and `"jack"` always pass a boolean, `false` if the device can't
     * report it, as ``isInUse`` and ``jackConnected`` do.
     * @param event The event to listen for
     * @param listener Called when the event occurs, with the new value of the property that changed (see above); for `"config"` it is passed nothing
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(event: HSAudioDevicePropertyEvent, listener: (value?: number | boolean | {id: number, name: string} | null) => void): void;

    /**
     * Remove a previously registered per-device event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    off(event: HSAudioDevicePropertyEvent, listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once for a per-device event.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed. Passed the new value, as for `on()`
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(event: HSAudioDevicePropertyEvent, listener: (value?: number | boolean | {id: number, name: string} | null) => void): void;

    /**
     * Returns a plain object describing this device, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object describing the device, with the values of its properties of the same names. Values the device doesn't support are `null`
     */
    toJSON(): {id: number, name: string, uid: string, isInput: boolean, isOutput: boolean, transportType: string, isInUse: boolean, jackConnected: boolean, inputChannels: number, outputChannels: number, volume: number | null, muted: boolean, balance: number | null, inputVolume: number | null, inputMuted: boolean, sampleRate: number | null};

    /**
     * The CoreAudio object ID of this device.
     */
    readonly id: number;

    /**
     * The human-readable name of this device (e.g. `"Built-in Output"`).
     */
    readonly name: string;

    /**
     * The persistent unique identifier for this device.
     */
    readonly uid: string;

    /**
     * Whether this device has output streams (can play audio).
     */
    readonly isOutput: boolean;

    /**
     * Whether this device has input streams (can record audio).
     */
    readonly isInput: boolean;

    /**
     * The transport mechanism: `"built-in"`, `"usb"`, `"bluetooth"`, `"bluetooth-le"`,
     * `"hdmi"`, `"display-port"`, `"firewire"`, `"airplay"`, `"avb"`,
     * `"thunderbolt"`, `"virtual"`, `"aggregate"`, `"pci"`, or `"unknown"`.
     */
    readonly transportType: string;

    /**
     * Whether any process (not just Hammerspoon) is currently using this device for input
     * or output - e.g. a call or dictation app has opened the microphone, or music is playing.
     * Listen for the `"inUse"` event to be told when this changes.
     */
    readonly isInUse: boolean;

    /**
     * Whether a jack (e.g. headphones) is connected to this device. Always `false` if the device
     * does not support jack sensing. Output jack state is reported for devices with output,
     * otherwise input jack state. Listen for the `"jack"` event to be told when this changes.
     */
    readonly jackConnected: boolean;

    /**
     * Number of output channels, or 0 if the device has no output.
     */
    readonly outputChannels: number;

    /**
     * Number of input channels, or 0 if the device has no input.
     */
    readonly inputChannels: number;

    /**
     * Output volume scalar in the range `0.0`–`1.0`, or `null` if the device has
     * no controllable output volume. Setting `null` is a no-op, and setting a value outside
     * `0.0`–`1.0` logs an error and leaves the volume unchanged (Hammerspoon v1 used `0`–`100`).
     */
    volume: number | null;

    /**
     * Whether output is muted. Always `false` if the device has no mutable output.
     */
    muted: boolean;

    /**
     * Output stereo balance in the range `0.0` (full left)–`1.0` (full right),
     * or `null` if balance control is not available, which is usual for devices that have a
     * single volume control rather than one per channel. Setting a value outside `0.0`–`1.0`
     * logs an error and leaves the balance unchanged.
     */
    balance: number | null;

    /**
     * Input (microphone) volume scalar in the range `0.0`–`1.0`, or `null` if
     * the device has no controllable input volume. Setting a value outside `0.0`–`1.0` logs
     * an error and leaves the volume unchanged (Hammerspoon v1 used `0`–`100`).
     */
    inputVolume: number | null;

    /**
     * Whether input is muted. Always `false` if the device has no mutable input.
     */
    inputMuted: boolean;

    /**
     * The current nominal sample rate in Hz (e.g. `44100`), or `null` if unknown.
     */
    sampleRate: number | null;

    /**
     * All sample rates (in Hz) that this device supports.
     * For devices that support a range, both the minimum and maximum are included.
     */
    readonly availableSampleRates: number[];

}

/**
 * An event name for `HSAudioDevice.on()`, `HSAudioDevice.off()` and `HSAudioDevice.once()`
 *
 * - `"vmout"`: The device's output volume changed
 * - `"vmin"`: The device's input volume changed
 * - `"mout"`: The device's output was muted or unmuted
 * - `"min"`: The device's input was muted or unmuted
 * - `"rate"`: The device's sample rate changed
 * - `"dsout"`: The device's output data source changed
 * - `"dsin"`: The device's input data source changed
 * - `"balance"`: The device's output stereo balance changed
 * - `"inUse"`: The device started or stopped being used by any process
 * - `"jack"`: A jack (e.g. headphones) was connected to or disconnected from the device
 * - `"config"`: The device's configuration changed (e.g. its streams or channel layout)
 */
type HSAudioDevicePropertyEvent = "vmout" | "vmin" | "mout" | "min" | "rate" | "dsout" | "dsin" | "balance" | "inUse" | "jack" | "config";

/**
 * An event name for `hs.audiodevice.on()`, `hs.audiodevice.off()` and `hs.audiodevice.once()`
 *
 * - `"dOut"`: The default output device changed
 * - `"dIn"`: The default input device changed
 * - `"dSErr"`: The device for alerts and sound effects changed
 * - `"dev+"`: An audio device was added
 * - `"dev-"`: An audio device was removed
 */
type HSAudioDeviceEvent = "dOut" | "dIn" | "dSErr" | "dev+" | "dev-";

/**
 * # Accessibility API Module
 *
 * This module provides access to macOS's powerful **Accessibility API**, allowing you to:
 * - Inspect UI elements in any application
 * - Monitor window and element changes
 * - Programmatically interact with UI elements
 *
 * ## Basic Usage
 *
 * ```js
 * // Get the focused UI element
 * const element = hs.ax.focusedElement();
 * console.log(element.role, element.title);
 *
 * // Watch an application's element for window creation events. Notifications bubble up
 * // from anywhere in the application's hierarchy, so this fires for every new window,
 * // not just one specific window.
 * const app = hs.application.frontmost();
 * hs.ax.on(app.axElement(), hs.ax.notificationTypes.windowCreated, (notification, element) => {
 *     console.log("New window:", element.title);
 * });
 *
 * // Watch a specific element (e.g. a text field found via findByRole) for value changes.
 * // Watching a specific element scopes the notification to just that element, rather
 * // than the whole application's hierarchy.
 * const field = hs.ax.findByRole(hs.ax.roles.textField, app.axElement())[0];
 * hs.ax.on(field, hs.ax.notificationTypes.valueChanged, (notification, element) => {
 *     console.log("Field changed:", element.value);
 * });
 * ```
 *
 * **Note:** Requires accessibility permissions in System Preferences.
 */
declare namespace hs.ax {
    /**
     * Get the system-wide accessibility element
     * @returns The system-wide AXElement, or nil if accessibility is not available
     */
    function systemWideElement(): HSAXElement | null;

    /**
     * Get the accessibility element for an application
     * @param element An HSApplication object
     * @returns The AXElement for the application, or nil if accessibility is not available
     */
    function applicationElement(element: HSApplication): HSAXElement | null;

    /**
     * Get the accessibility element for a window
     * @param window An HSWindow  object
     * @returns The AXElement for the window, or nil if accessibility is not available
     */
    function windowElement(window: HSWindow): HSAXElement | null;

    /**
     * Get the accessibility element at the specific screen position
     * @param point An HSPoint containing screen coordinates. A plain object such as `{x: 100, y: 200}` is not accepted; use `new HSPoint(100, 200)`.
     * @returns The AXElement at that position, or nil if none found
     */
    function elementAtPoint(point: HSPoint): HSAXElement | null;

    /**
     * Register a listener for AX events on a specific element
     * @remarks If a watcher can't be started, the `Error` says why, and when the Accessibility API reported an error its `code` property is that error's name: e.g. `"kAXErrorAPIDisabled"` (the application has turned the Accessibility API off, as Firefox in kiosk mode does, so retrying won't help), `"kAXErrorNotificationUnsupported"` (the element doesn't send that notification) or `"kAXErrorCannotComplete"` (the application didn't respond, e.g. because it is still starting up). When `notification` is an array, registration is all-or-nothing: if any one of them fails, none are left registered. Listeners are removed automatically when the watched element is destroyed, or when its application quits, so there is no need to call `off` in either case (doing so is harmless). A listener registered for `uIElementDestroyed` is still called for the element's destruction before it is removed.
     * @param element An HSAXElement to watch. Passing an application's element causes matching notifications to bubble up from anywhere in that application's hierarchy (e.g. AXWindowCreated for any window in the app, not just one); passing a specific descendant element scopes the notification to just that element
     * @param notification An event name, or an array of event names, to watch for with the same listener
     * @param listener A function called with the notification name and the accessibility element it applies to
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(element: HSAXElement, notification: string | string[], listener: (notification: string, element: HSAXElement) => void): void;

    /**
     * Remove a previously registered listener for AX events on a specific element
     *
     * Listeners for an element that has been destroyed, or whose application has quit, are removed automatically, so this is only needed to stop watching an element that still exists.
     * @param element The HSAXElement that was passed to `on`
     * @param notification The event name, or array of event names, to stop watching
     * @param listener The function/lambda provided when adding the watcher
     */
    function off(element: HSAXElement, notification: string | string[], listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once for AX events on a specific element
     * @remarks A failure to start the watcher throws an `Error` with a `code`, as for `on`.
     * @param element An HSAXElement to watch - see `on` for the application-vs-descendant bubbling behavior
     * @param notification An event name, or an array of event names, to watch for with the same listener
     * @param listener Called once (per registered notification name), then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(element: HSAXElement, notification: string | string[], listener: (notification: string, element: HSAXElement) => void): void;

    /**
     * Fetch the focused UI element
     * @returns An HSAXElement representing the focused UI element, or nil if none was found
     */
    function focusedElement(): HSAXElement | null;

    /**
     * Find AX elements matching a given role
     * @param role The role name to search for (e.g. "AXButton", or hs.ax.roles.button)
     * @param parent An HSAXElement to search within
     * @returns An array of matching HSAXElement objects
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function findByRole(role: string, parent: HSAXElement): HSAXElement[];

    /**
     * Find AX elements whose title contains a given string
     * @param title The string to search for within element titles
     * @param parent An HSAXElement to search within
     * @returns An array of matching HSAXElement objects
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function findByTitle(title: string, parent: HSAXElement): HSAXElement[];

    /**
     * Print the accessibility hierarchy of an element to the Console
     * @param element An HSAXElement to print. If omitted, the system-wide element is used
     * @param maxDepth Maximum number of levels to traverse. Defaults to 5
     */
    function printHierarchy(element?: HSAXElement | null, maxDepth?: number): void;

    /**
     * A dictionary containing all of the notification types that can be used with hs.ax.on()
     */
    const notificationTypes: Record<string, string>;

    /**
     * A dictionary containing all of the known accessibility roles that elements can have, for use with hs.ax.findByRole() and similar
     */
    const roles: Record<string, string>;

}

/**
 * Object representing an Accessibility element. You should not instantiate this directly, but rather, use the hs.ax methods to create these as required.
 */
declare class HSAXElement {
    /**
     * The element's children
     * @returns An array of HSAXElement objects
     */
    children(): HSAXElement[];

    /**
     * Get a specific child by index
     * @param index The index to fetch
     * @returns An HSAXElement object, if a child exists at the given index
     */
    childAtIndex(index: number): HSAXElement | null;

    /**
     * Get all available attribute names
     * @returns An array of attribute names
     */
    attributeNames(): string[];

    /**
     * Get the value of a specific attribute
     *
     * Accessibility values are converted to JavaScript values: elements become `HSAXElement`s, points
     * `HSPoint`s, sizes `HSSize`s, rectangles `HSRect`s and ranges (e.g. `AXSelectedTextRange`)
     * `{location, length}` objects (see `HSAXRange`). Strings, numbers, booleans, arrays and
     * dictionaries are converted as you'd expect.
     * @param attribute The attribute name to fetch the value for
     * @returns The requested value, or `null` if none was found
     */
    attributeValue(attribute: string): any | null;

    /**
     * Set the value of a specific attribute
     *
     * The value must be of the type the Accessibility API expects for the attribute. For the
     * well-known attributes below the type is checked first, and a value of the wrong type throws
     * an error naming the expected type.
     *
     * | Attribute | Expected value |
     * |---|---|
     * | `AXPosition` | an `HSPoint` |
     * | `AXSize` | an `HSSize` |
     * | `AXFrame` | an `HSRect` |
     * | `AXFocused`, `AXMain`, `AXMinimized`, `AXHidden`, `AXFrontmost`, `AXFullScreen`, `AXSelected`, `AXExpanded`, `AXDisclosing`, `AXEnhancedUserInterface` | a boolean |
     * | `AXSelectedText` | a string |
     * | `AXSelectedTextRange` | a range, e.g. `{location: 0, length: 5}` (see `HSAXRange`) |
     * | `AXSelectedTextRanges` | a non-empty array of ranges |
     *
     * Plain objects such as `{x: 1, y: 2}` are not accepted for geometry attributes; use `new HSPoint(1, 2)`.
     * Ranges, however, are plain `{location, length}` objects, and any such object is sent to the
     * Accessibility API as a range, whichever attribute it's for.
     *
     * If the Accessibility API refuses the change, this throws an `Error` whose message says why, and whose
     * `code` property is the Accessibility error's name, e.g. `"kAXErrorAttributeUnsupported"` (the element
     * doesn't have the attribute), `"kAXErrorIllegalArgument"` (the value isn't valid for it) or
     * `"kAXErrorCannotComplete"` (the application didn't respond). A value of the wrong type for one of
     * the attributes above throws an `Error` with no `code`.
     * @param attribute The attribute name to set
     * @param value The value to set
     * @returns `true` if the attribute was set. Failures throw rather than returning `false`.
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    setAttributeValue(attribute: string, value: any): boolean;

    /**
     * Check if an attribute is settable
     * @param attribute An attribute name
     * @returns True if the attribute is settable, otherwise False
     */
    isAttributeSettable(attribute: string): boolean;

    /**
     * Get the names of the parameterized attributes the element supports
     *
     * Parameterized attributes are attributes whose value depends on a parameter you give, e.g. the
     * text in a given range of a text field (`AXStringForRange`). Get their values with
     * `parameterizedAttributeValue()`.
     * @returns An array of parameterized attribute names
     */
    parameterizedAttributeNames(): string[];

    /**
     * Get the value of a parameterized attribute
     *
     * Parameterized attributes answer a question about part of an element, mostly about its text. The
     * parameter must be of the type the attribute expects; for the well-known attributes below it is
     * checked first, and a parameter of the wrong type throws an error naming the expected type.
     *
     * | Attribute | Parameter | Value |
     * |---|---|---|
     * | `AXStringForRange` | a range (see `HSAXRange`) | the text in that range |
     * | `AXAttributedStringForRange` | a range | the text in that range, without its styling |
     * | `AXBoundsForRange` | a range | an `HSRect`: where that text is on screen |
     * | `AXLineForIndex` | a character index | the number of the line holding that character |
     * | `AXRangeForLine` | a line number | the range of that line's characters |
     * | `AXRangeForIndex` | a character index | the range of the composed character at that index |
     * | `AXStyleRangeForIndex` | a character index | the range of text styled like the character at that index |
     * | `AXRangeForPosition` | an `HSPoint` on screen | the range of the character at that point |
     * | `AXCellForColumnAndRow` | an array `[column, row]` | the `HSAXElement` for that table cell |
     * | `AXLayoutPointForScreenPoint`, `AXScreenPointForLayoutPoint` | an `HSPoint` | an `HSPoint` |
     * | `AXLayoutSizeForScreenSize`, `AXScreenSizeForLayoutSize` | an `HSSize` | an `HSSize` |
     *
     * Values are converted to JavaScript as for `attributeValue()`. Use `parameterizedAttributeNames()` to
     * see which attributes an element supports. Web browsers mostly use their own text-marker attributes
     * instead, which are not supported.
     *
     * If the Accessibility API refuses the request, this throws an `Error` whose message says why, and whose
     * `code` property is the Accessibility error's name, e.g. `"kAXErrorIllegalArgument"` (the parameter isn't
     * valid, such as a range beyond the end of the text) or `"kAXErrorCannotComplete"` (the application didn't
     * respond). An attribute the element doesn't support is not an error: it returns `null`. A parameter of the
     * wrong type for one of the attributes above throws an `Error` with no `code`.
     * @param attribute The parameterized attribute name
     * @param parameter The parameter to pass
     * @returns The attribute's value, or `null` if it has none, or the element doesn't support the attribute
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    parameterizedAttributeValue(attribute: string, parameter: HSAXRange | number | number[] | HSPoint | HSSize | HSAXElement): any | null;

    /**
     * Get all available action names
     * @returns An array of available action names
     */
    actionNames(): string[];

    /**
     * Perform a specific action
     *
     * If the Accessibility API refuses the action, this throws an `Error` whose message says why, and whose
     * `code` property is the Accessibility error's name, e.g. `"kAXErrorActionUnsupported"` or
     * `"kAXErrorAttributeUnsupported"` (the element doesn't have the action; AppKit applications report the
     * latter) or `"kAXErrorCannotComplete"` (the application didn't respond). Use `actionNames()` to see
     * which actions an element supports.
     * @param action The action to perform
     * @returns `true` if the action was performed. Failures throw rather than returning `false`.
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    performAction(action: string): boolean;

    /**
     * Test whether this element and another refer to the same underlying accessibility object
     * @param other Another HSAXElement to compare against
     * @returns True if both objects represent the same underlying accessibility element
     */
    isEqualToElement(other: HSAXElement | null): boolean;

    /**
     * The element's role (e.g., "AXWindow", "AXButton")
     */
    readonly role: string | null;

    /**
     * The element's subrole
     */
    readonly subrole: string | null;

    /**
     * The element's title
     */
    readonly title: string | null;

    /**
     * The element's value
     */
    readonly value: any | null;

    /**
     * The element's description
     */
    readonly elementDescription: string | null;

    /**
     * Whether the element is enabled
     */
    readonly isEnabled: boolean;

    /**
     * Whether the element is focused
     */
    isFocused: boolean;

    /**
     * The element's position on screen
     */
    position: HSPoint | null;

    /**
     * The element's size
     */
    size: HSSize | null;

    /**
     * The element's frame (position and size combined)
     */
    frame: HSRect | null;

    /**
     * The element's parent
     */
    readonly parent: HSAXElement | null;

    /**
     * Get the process ID of the application that owns this element
     */
    readonly pid: number;

}

/**
 * A range of characters in an element's text, e.g. its selection (`AXSelectedTextRange`). Ranges count UTF-16 code units, like JavaScript string indexes
 */
interface HSAXRange {
    /** The index of the first character in the range */
    location: number;
    /** The number of characters in the range */
    length: number;
}

/**
 * Inspect, connect to and scan for Bluetooth devices, and watch them connect and disconnect.
 *
 * The module offers two kinds of object, because macOS identifies them in two different ways:
 *  - `HSBluetoothDevice`: a device macOS knows by its Bluetooth address, such as headphones, a
 *    keyboard or a mouse paired with this Mac. These have battery levels and system-wide
 *    connect/disconnect events.
 *  - `HSBluetoothPeripheral`: a Bluetooth Low Energy (BLE) peripheral, found by `scan()`, which
 *    Hammerspoon can connect to itself to read and write its GATT characteristics. macOS gives
 *    these a UUID `identifier` instead of revealing their address.
 *
 * ```javascript
 * hs.bluetooth.pairedDevices().forEach(d => console.log(d.name + " " + d.address))
 *
 * hs.bluetooth.connectedDevices()
 *     .filter(d => d.batteryLevel !== null)
 *     .forEach(d => console.log(d.name + ": " + d.batteryLevel + "%"))
 *
 * hs.bluetooth.on('connected', d => console.log(d.name + " connected"))
 * hs.bluetooth.on('powerChanged', on => console.log("Bluetooth is " + (on ? "on" : "off")))
 *
 * hs.bluetooth.scan({ seconds: 5 })
 *     .then(nearby => nearby.forEach(p => console.log((p.name ?? p.identifier) + " " + p.rssi + " dBm")))
 * ```
 *
 * macOS asks the user for Bluetooth permission the first time this module talks to Bluetooth.
 * Use `hs.permissions.checkBluetooth()` to see whether it has been granted.
 */
declare namespace hs.bluetooth {
    /**
     * All devices paired with this Mac, connected or not.
     * @returns An array of `HSBluetoothDevice` objects
     */
    function pairedDevices(): HSBluetoothDevice[];

    /**
     * The paired devices macOS currently has connected.
     * @returns An array of `HSBluetoothDevice` objects
     */
    function connectedDevices(): HSBluetoothDevice[];

    /**
     * Looks up a device macOS knows by its Bluetooth address.
     * @param address The device's address, as `"a4-83-e7-12-34-56"` or `"A4:83:E7:12:34:56"`
     * @returns The `HSBluetoothDevice`, or `null` if macOS doesn't know a device with that address
     */
    function device(address: string): HSBluetoothDevice | null;

    /**
     * The BLE peripherals Hammerspoon is connected to, with `HSBluetoothPeripheral.connect()`.
     * @returns An array of `HSBluetoothPeripheral` objects
     */
    function connectedPeripherals(): HSBluetoothPeripheral[];

    /**
     * Looks up a BLE peripheral by its identifier.
     *
     * Hammerspoon must have seen the peripheral in a scan, or Bluetooth must already be in use, for it to be found. This lookup doesn't start Bluetooth itself, so it never shows the permission prompt.
     * @param identifier The peripheral's `identifier`, a UUID
     * @returns The `HSBluetoothPeripheral`, or `null` if it isn't known
     */
    function peripheral(identifier: string): HSBluetoothPeripheral | null;

    /**
     * Scans for BLE peripherals nearby. Only one scan can run at a time.
     *
     * Each peripheral found is also delivered to `'discovered'` listeners (see `on()`) as soon as it's seen.
     * @param options How to scan
     * @returns A Promise resolving to the peripherals found when the scan ends, or when `stopScan()` is called. Rejects if a scan is already running, the options are invalid, or Bluetooth is unavailable
     */
    function scan(options?: {
        /** How long to scan for, counted from when Bluetooth is ready (e.g. after the permission prompt is answered). Defaults to `10` */
        seconds?: number;
        /** Only report peripherals advertising one of these service UUIDs */
        services?: string[];
        /** Deliver every advertisement to `'discovered'` listeners, not just the first from each peripheral, e.g. to follow signal strength. Defaults to `false` */
        allowDuplicates?: boolean;
    } | null): Promise<HSBluetoothPeripheral[]>;

    /**
     * Ends a scan started by `scan()` early. Its Promise resolves with the peripherals found so far.
     */
    function stopScan(): void;

    /**
     * Searches for discoverable classic Bluetooth devices nearby, such as headphones in pairing mode. Only one search can run at a time.
     *
     * This interrupts the audio of connected Bluetooth headphones while it runs.
     * @param options How to search
     * @returns A Promise resolving to the devices found when the search ends, or when `stopInquiry()` is called. Rejects if a search is already running, the options are invalid, or the search fails
     */
    function inquiry(options?: {
        /** How long to search for, from 1 to 255. Defaults to `10` */
        seconds?: number;
    } | null): Promise<HSBluetoothDevice[]>;

    /**
     * Ends a search started by `inquiry()` early. Its Promise resolves with the devices found so far.
     */
    function stopInquiry(): void;

    /**
     * Register a listener for Bluetooth events.
     *
     * Listeners receive:
     *  - `"connected"`, `"disconnected"`: the `HSBluetoothDevice` that macOS connected or disconnected. For Hammerspoon's own connections to BLE peripherals, listen on the `HSBluetoothPeripheral` instead.
     *  - `"powerChanged"`: `true` when Bluetooth is turned on, `false` when it's turned off
     *  - `"discovered"`: each `HSBluetoothPeripheral` found while `hs.bluetooth.scan()` runs
     * @param event The event to listen for
     * @param listener Called with the event's device or peripheral, or for `"powerChanged"` the new power state
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSBluetoothEvent, listener: (arg: HSBluetoothDevice | HSBluetoothPeripheral | boolean) => void): void;

    /**
     * Remove a previously registered Bluetooth event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSBluetoothEvent, listener: (arg: HSBluetoothDevice | HSBluetoothPeripheral | boolean) => void): void;

    /**
     * Register a listener that fires at most once for a Bluetooth event.
     * @param event The event to listen for
     * @param listener Called the next time the event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSBluetoothEvent, listener: (arg: HSBluetoothDevice | HSBluetoothPeripheral | boolean) => void): void;

    /**
     * Whether the Mac's Bluetooth is turned on.
     */
    const powered: boolean;

    /**
     * Whether a BLE scan started by `scan()` is running.
     */
    const isScanning: boolean;

    /**
     * Whether a search for classic devices started by `inquiry()` is running.
     */
    const isInquiring: boolean;

}

/**
 * A Bluetooth device macOS knows: one paired with this Mac, or one found by `hs.bluetooth.inquiry()`.
 *
 * Obtain devices from the ``hs.bluetooth`` module; do not instantiate them directly. A device is
 * identified by its `address`, and the same device is returned as the same object for as long as
 * you hold on to it.
 *
 * Bluetooth Low Energy (BLE) peripherals found by `hs.bluetooth.scan()` are `HSBluetoothPeripheral`
 * objects instead. A paired device that also speaks BLE can give you its peripheral with
 * `lowEnergyPeripheral()`, e.g. to read its GATT characteristics.
 *
 * ## Battery levels
 *
 * ```javascript
 * hs.bluetooth.connectedDevices().forEach(d => {
 *     if (d.batteryLevel !== null) console.log(d.name + ": " + d.batteryLevel + "%")
 * })
 * ```
 */
declare class HSBluetoothDevice {
    /**
     * Connects the device to the Mac, the same way macOS would, e.g. so headphones become available as an audio device.
     * @returns A Promise resolving to this device once it's connected, or rejecting if the connection fails or takes longer than 20 seconds
     */
    connect(): Promise<HSBluetoothDevice>;

    /**
     * Disconnects the device from the Mac. This ends macOS's own connection, not just Hammerspoon's, as if you had disconnected it in System Settings.
     * @returns A Promise resolving to this device once it's disconnected
     */
    disconnect(): Promise<HSBluetoothDevice>;

    /**
     * Reads the current signal strength of a connected device.
     * @returns A Promise resolving to the signal strength in dBm, or rejecting if the device isn't connected
     */
    readRSSI(): Promise<number>;

    /**
     * Finds the BLE peripheral of a connected device that also speaks Bluetooth Low Energy, such as a Magic Keyboard or a heart-rate strap, so you can use its GATT services.
     *
     * macOS doesn't link a paired device to its BLE side, so this looks for the BLE peripheral connected to the Mac with the same name. It rejects rather than guess if several have that name, and resolves to `null` if none does (e.g. the device doesn't use BLE, or it was renamed after pairing). The peripheral still needs `connect()` before its GATT methods can be used.
     * @returns A Promise resolving to the device's peripheral, or `null` if it has none. Rejects if the device isn't connected, several peripherals match, or Bluetooth is unavailable
     */
    lowEnergyPeripheral(): Promise<HSBluetoothPeripheral | null>;

    /**
     * Register a listener for this device's events.
     *
     * Listeners for `"connected"` and `"disconnected"` are called with no arguments whenever macOS connects or disconnects the device. A device with listeners keeps working after you drop your reference to it.
     * @param event The event to listen for
     * @param listener Called when the event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(event: HSBluetoothDeviceEvent, listener: () => void): void;

    /**
     * Remove a previously registered listener for this device's events.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    off(event: HSBluetoothDeviceEvent, listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once for one of this device's events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(event: HSBluetoothDeviceEvent, listener: () => void): void;

    /**
     * Returns a plain object describing this device, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object describing the device, with the values of its properties of the same names
     */
    toJSON(): {name: string | null, address: string, isPaired: boolean, isConnected: boolean, rssi: number | null, batteryLevel: number | null, batteryLevels: HSBluetoothBatteryLevels | null, majorClass: number, minorClass: number};

    /**
     * The device's name, or `null` if it hasn't reported one.
     */
    readonly name: string | null;

    /**
     * The device's Bluetooth address, in the form `xx-xx-xx-xx-xx-xx`.
     */
    readonly address: string;

    /**
     * Whether the device is paired with this Mac.
     */
    readonly isPaired: boolean;

    /**
     * Whether macOS currently has the device connected.
     */
    readonly isConnected: boolean;

    /**
     * Whether the device is marked as a favorite in macOS.
     */
    readonly isFavorite: boolean;

    /**
     * The device's raw Bluetooth Class of Device value.
     */
    readonly classOfDevice: number;

    /**
     * The major device class, e.g. `4` for audio devices or `5` for peripherals such as keyboards and mice.
     */
    readonly majorClass: number;

    /**
     * The minor device class, whose meaning depends on `majorClass`.
     */
    readonly minorClass: number;

    /**
     * The major service classes the device advertises, as a bitmask.
     */
    readonly serviceClasses: number;

    /**
     * The names of the device's classic Bluetooth (SDP) services, e.g. `["Audio Sink", "AVRCP Controller"]`.
     */
    readonly serviceNames: string[];

    /**
     * The signal strength in dBm that macOS last measured for the device, or `null` if there is none. Call `readRSSI()` for a fresh reading from a connected device.
     */
    readonly rssi: number | null;

    /**
     * When the device was last used or found by an inquiry, in Unix seconds, or `null` if unknown.
     */
    readonly lastSeen: number | null;

    /**
     * The device's battery level as a percentage, or `null` if macOS doesn't know it.
     *
     * This is what macOS itself reports: for Apple's Magic accessories from the system, and for AirPods and Beats from what macOS last heard from them. For earbuds it is the lower of the two buds; see `batteryLevels` for each one. For a device that reports its battery over BLE instead, read it with `lowEnergyPeripheral()` and `readBatteryLevel()`.
     */
    readonly batteryLevel: number | null;

    /**
     * The individual battery levels of a device with several batteries, such as earbuds and their case, or `null` if it has only one (or none is known).
     */
    readonly batteryLevels: HSBluetoothBatteryLevels | null;

}

/**
 * A Bluetooth Low Energy (BLE) peripheral, found by `hs.bluetooth.scan()` or through a paired device's `lowEnergyPeripheral()`.
 *
 * Obtain peripherals from the ``hs.bluetooth`` module; do not instantiate them directly. A
 * peripheral is identified by its `identifier`, and the same peripheral is returned as the same
 * object for as long as you hold on to it.
 *
 * Call `connect()` before using its GATT services. A connected peripheral stays connected, and
 * keeps delivering its events, until you call `disconnect()`, even if you drop your reference to it.
 *
 * ```javascript
 * async function watchSensor() {
 *     const [sensor] = await hs.bluetooth.scan({ seconds: 5, services: ["181A"] })
 *     await sensor.connect()
 *     const bytes = await sensor.readValue("181A", "2A6E")
 *     sensor.on("value", (service, characteristic, value) => console.log(characteristic + ": " + value))
 *     await sensor.subscribe("181A", "2A6E")
 * }
 * watchSensor()
 * ```
 */
declare class HSBluetoothPeripheral {
    /**
     * Reads the peripheral's battery level from its standard GATT Battery service. The peripheral must be connected.
     * @returns A Promise resolving to the battery percentage, or `null` if the peripheral has no Battery service
     */
    readBatteryLevel(): Promise<number | null>;

    /**
     * Connects Hammerspoon to the peripheral, so its GATT services can be used. It stays connected until `disconnect()` is called, even if you drop your reference to it.
     * @returns A Promise resolving to this peripheral once it's connected, or rejecting if the connection fails or takes longer than 20 seconds
     */
    connect(): Promise<HSBluetoothPeripheral>;

    /**
     * Disconnects Hammerspoon from the peripheral. If macOS has its own connection to it (e.g. a paired keyboard), that connection stays.
     * @returns A Promise resolving to this peripheral once it's disconnected
     */
    disconnect(): Promise<HSBluetoothPeripheral>;

    /**
     * Reads the current signal strength of a connected peripheral.
     * @returns A Promise resolving to the signal strength in dBm, or rejecting if the peripheral isn't connected
     */
    readRSSI(): Promise<number>;

    /**
     * Discovers the GATT services of a connected peripheral.
     * @returns A Promise resolving to the UUIDs of the peripheral's services, e.g. `["180A", "180F"]`
     */
    discoverServices(): Promise<string[]>;

    /**
     * Discovers the characteristics of one of a connected peripheral's GATT services.
     * @param service The service UUID: 16-bit (`"180F"`), 32-bit, or 128-bit
     * @returns A Promise resolving to the service's characteristics. `properties` lists what each supports: `"read"`, `"write"`, `"writeWithoutResponse"`, `"notify"`, `"indicate"`, `"broadcast"`, `"authenticatedSignedWrites"` and `"extendedProperties"`
     */
    discoverCharacteristics(service: string): Promise<{uuid: string, properties: string[], isNotifying: boolean}[]>;

    /**
     * Reads the value of a GATT characteristic of a connected peripheral. The service and characteristic are discovered first if needed.
     * @param service The service UUID, e.g. `"180F"`
     * @param characteristic The characteristic UUID, e.g. `"2A19"`
     * @returns A Promise resolving to the characteristic's value
     */
    readValue(service: string, characteristic: string): Promise<Uint8Array>;

    /**
     * Writes the value of a GATT characteristic of a connected peripheral. Writes to one characteristic are sent in the order they're made.
     * @param service The service UUID
     * @param characteristic The characteristic UUID
     * @param value The bytes to write. A string is written as UTF-8
     * @param options With `withoutResponse: true`, write without asking the peripheral to confirm it, which is faster but can't tell whether it arrived. Defaults to `false`
     * @returns A Promise resolving once the peripheral has accepted the write (or, without a response, once it has been sent)
     */
    writeValue(service: string, characteristic: string, value: Uint8Array | ArrayBuffer | number[] | string, options?: {withoutResponse?: boolean}): Promise<void>;

    /**
     * Subscribes to a GATT characteristic of a connected peripheral, so each new value is delivered as a `"value"` event (see `on()`).
     * @param service The service UUID
     * @param characteristic The characteristic UUID, which must support `"notify"` or `"indicate"`
     * @returns A Promise resolving once the peripheral has started sending values
     */
    subscribe(service: string, characteristic: string): Promise<void>;

    /**
     * Stops a subscription started by `subscribe()`.
     * @param service The service UUID
     * @param characteristic The characteristic UUID
     * @returns A Promise resolving once the peripheral has stopped sending values
     */
    unsubscribe(service: string, characteristic: string): Promise<void>;

    /**
     * Register a listener for this peripheral's events.
     *
     * Listeners receive:
     *  - `"connected"`, `"disconnected"`: no arguments, when Hammerspoon's connection to the peripheral opens or closes
     *  - `"value"`: `(service, characteristic, value)`, the UUIDs and the new value (a Uint8Array) of a characteristic you subscribed to. While subscribed, values fetched by `readValue()` arrive here too, since the peripheral sends both the same way
     *
     * A peripheral with listeners keeps working after you drop your reference to it.
     * @param event The event to listen for
     * @param listener Called when the event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(event: HSBluetoothPeripheralEvent, listener: (service?: string, characteristic?: string, value?: Uint8Array) => void): void;

    /**
     * Remove a previously registered listener for this peripheral's events.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    off(event: HSBluetoothPeripheralEvent, listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once for one of this peripheral's events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(event: HSBluetoothPeripheralEvent, listener: (service?: string, characteristic?: string, value?: Uint8Array) => void): void;

    /**
     * Returns a plain object describing this peripheral, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object describing the peripheral, with the values of its properties of the same names
     */
    toJSON(): {identifier: string, name: string | null, isConnected: boolean, rssi: number | null, lastSeen: number | null, batteryLevel: number | null};

    /**
     * The peripheral's identifier, a UUID that macOS assigns in place of its Bluetooth address, which it doesn't reveal. It is stable on this Mac, but differs between Macs.
     */
    readonly identifier: string;

    /**
     * The peripheral's name, or `null` if it hasn't reported one.
     */
    readonly name: string | null;

    /**
     * Whether Hammerspoon is connected to the peripheral.
     */
    readonly isConnected: boolean;

    /**
     * The last known signal strength in dBm, or `null` if there is none. It is updated by `hs.bluetooth.scan()` and `readRSSI()`.
     */
    readonly rssi: number | null;

    /**
     * When the peripheral was last seen, in Unix seconds: in a scan, or while connected. `null` if unknown.
     */
    readonly lastSeen: number | null;

    /**
     * The peripheral's last advertisement, if a scan has seen one, otherwise `null`.
     */
    readonly advertisement: HSBluetoothAdvertisement | null;

    /**
     * The battery level last read by `readBatteryLevel()`, as a percentage, or `null` if it hasn't been read.
     */
    readonly batteryLevel: number | null;

}

/**
 * The battery levels of a device with several batteries, each a percentage. Only the ones the device reports are present
 */
interface HSBluetoothBatteryLevels {
    /** The left earbud's battery */
    left?: number;
    /** The right earbud's battery */
    right?: number;
    /** The case's battery */
    case?: number;
}

/**
 * What a Bluetooth LE peripheral advertised
 */
interface HSBluetoothAdvertisement {
    /** The name it advertised */
    localName: string | null;
    /** Whether it accepts connections */
    isConnectable: boolean | null;
    /** Its transmit power level, in dBm */
    txPower: number | null;
    /** The UUIDs of the services it advertised */
    serviceUUIDs: string[];
    /** Its manufacturer-specific data */
    manufacturerData: Uint8Array | null;
    /** Its service data, keyed by service UUID */
    serviceData: Record<string, Uint8Array>;
}

/**
 * An event name for `HSBluetoothDevice.on()`, `HSBluetoothDevice.off()` and `HSBluetoothDevice.once()`
 *
 * - `"connected"`: macOS connected the device
 * - `"disconnected"`: macOS disconnected the device
 */
type HSBluetoothDeviceEvent = "connected" | "disconnected";

/**
 * An event name for `hs.bluetooth.on()`, `hs.bluetooth.off()` and `hs.bluetooth.once()`
 *
 * - `"connected"`: macOS connected a Bluetooth device
 * - `"disconnected"`: macOS disconnected a Bluetooth device
 * - `"powerChanged"`: Bluetooth was turned on or off
 * - `"discovered"`: `hs.bluetooth.scan()` found a peripheral
 */
type HSBluetoothEvent = "connected" | "disconnected" | "powerChanged" | "discovered";

/**
 * An event name for `HSBluetoothPeripheral.on()`, `HSBluetoothPeripheral.off()` and `HSBluetoothPeripheral.once()`
 *
 * - `"connected"`: Hammerspoon's connection to the peripheral opened
 * - `"disconnected"`: Hammerspoon's connection to the peripheral closed
 * - `"value"`: A characteristic you subscribed to has a new value
 */
type HSBluetoothPeripheralEvent = "connected" | "disconnected" | "value";

/**
 * Discover and publish Bonjour (mDNS / Zeroconf) network services.
 *
 * Use `createSearch()` to search the network for services advertised by other
 * devices, and `advertise()` to advertise your own. The `networkServices()`
 * convenience function returns a snapshot of all service types currently
 * active on the local network.
 *
 * ## Common service type strings
 *
 * The `hs.bonjour.serviceTypes` object maps short names to their mDNS strings,
 * e.g. `hs.bonjour.serviceTypes.ssh` → `"_ssh._tcp."`.
 *
 * ## Searching for a service
 *
 * ```js
 * // Find all SSH services on the local network and resolve each one
 * const search = hs.bonjour.createSearch()
 * search.findServices('_ssh._tcp.', 'local.', (event, svc, moreComing) => {
 *     if (event === 'serviceFound') {
 *         svc.resolve(5, ev => {
 *             if (ev === 'resolved') console.log(svc.hostname + ':' + svc.port)
 *         })
 *     }
 * })
 * ```
 *
 * ## Advertising a service
 *
 * ```js
 * hs.bonjour.advertise('My Web Server', '_http._tcp.', 8080, ev => {
 *     if (ev === 'published') console.log('Now advertising!')
 *     else if (ev === 'error') console.error('Advertising failed')
 * })
 * // Later, to stop:
 * hs.bonjour.stopAdvertising('My Web Server', '_http._tcp.')
 * ```
 *
 * ## Listing all active service types
 *
 * ```js
 * hs.bonjour.networkServices(5).then(types => {
 *     console.log('Active service types: ' + types.join(', '))
 * })
 * ```
 */
declare namespace hs.bonjour {
    /**
     * Creates a new Bonjour search for discovering services or domains.
     *
     * Call one of the `find…` methods on the returned search to start
     * discovering. Remove it with `removeSearch()` when finished.
     * @returns a new `HSBonjourSearch`
     */
    function createSearch(): HSBonjourSearch;

    /**
     * Stops and removes a previously created search.
     * @param search the search returned by `createSearch()`
     */
    function removeSearch(search: HSBonjourSearch): void;

    /**
     * Starts advertising a local service on the network.
     *
     * The optional callback receives `(event)` or `(event, errorMessage)`:
     * - `"published"` — now advertising
     * - `"stopped"` — advertisement stopped
     * - `"error"` — publication failed; error message in second argument
     *
     * If `domain` is omitted or not a string, it defaults to `"local."`.
     * If the 4th argument is a function, it is used as the callback and domain
     * defaults to `"local."`.
     * @param name human-readable name shown to browsers (e.g. `"My Web Server"`)
     * @param type service type in `"_proto._tcp."` or `"_proto._udp."` form
     * @param port port number the service listens on
     * @param domain mDNS domain; defaults to `"local."` if an empty string is passed
     * @param callback Optional function called on status changes with event name and optional error message
     */
    function advertise(name: string, type: string, port: number, domain: string, callback?: ((event: string, error?: string) => void) | null): void;

    /**
     * Stops advertising a service previously started with `advertise()`.
     * @param name the name passed to `advertise()`
     * @param type the type passed to `advertise()`
     */
    function stopAdvertising(name: string, type: string): void;

    /**
     * Returns a Promise that resolves to an array of service-type strings
     * currently advertised on the local network.
     *
     * Internally searches for `_services._dns-sd._udp.` services, collects
     * results for up to `timeout` seconds (or until the browser signals no more
     * results), then resolves.
     * @param timeout maximum seconds to wait (omit or pass `0` to use the default 5 s)
     * @returns a Promise resolving to an array of service-type strings such as `"_http._tcp."`
     */
    function networkServices(timeout?: number): Promise<string[]>;

    /**
     * A frozen object mapping short service-type names to their mDNS strings.
     *
     * Populated by the JavaScript enhancement layer.
     */
    const serviceTypes: Record<string, string>;

}

/**
 * Discovers Bonjour services and domains advertised on the local network.
 *
 * Create via `hs.bonjour.newSearch()`, then call one of the `find…` methods.
 * Each search type uses its own underlying `NetServiceBrowser`, so service and
 * domain searches can run concurrently. Restarting any single search type stops
 * only that browser before beginning the new one.
 *
 * ## Service search callback events
 *
 * | Event | Data | Description |
 * |-------|------|-------------|
 * | `"serviceFound"` | `HSBonjourService` | A matching service appeared |
 * | `"serviceRemoved"` | `HSBonjourService` | A previously found service disappeared |
 * | `"error"` | error string | The search failed |
 *
 * ## Domain search callback events
 *
 * | Event | Data | Description |
 * |-------|------|-------------|
 * | `"domainFound"` | domain string | A domain was discovered |
 * | `"domainRemoved"` | domain string | A domain disappeared |
 * | `"error"` | error string | The search failed |
 */
declare class HSBonjourSearch {
    /**
     * Searches for services of the given type in the given domain.
     *
     * If a service search is already active it is stopped before starting the
     * new one. Domain searches are unaffected. The callback receives
     * `(event, service, moreComing)` — see the type documentation for the
     * complete event table.
     * @remarks A running search, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @param type service type string, e.g. `"_http._tcp."` or `"_ssh._tcp."`
     * @param domain mDNS domain; `"local."` for the local link, `""` for all domains
     * @param callback Called for each result with event name, service object, and whether more results are expected
     * @returns self, for chaining
     */
    findServices(type: string, domain: string, callback: (event: string, service: HSBonjourService, moreComing: boolean) => void): HSBonjourSearch;

    /**
     * Searches for domains visible to this machine (browsable domains).
     *
     * If a browsable-domain search is already active it is stopped before
     * starting the new one. Service and registration-domain searches are
     * unaffected. The callback receives `(event, domain, moreComing)`.
     * @param callback Called for each result with event name, domain string, and whether more results are expected
     * @returns self, for chaining
     */
    findBrowsableDomains(callback: (event: string, domain: string, moreComing: boolean) => void): HSBonjourSearch;

    /**
     * Searches for domains on which this machine can register services.
     *
     * If a registration-domain search is already active it is stopped before
     * starting the new one. Service and browsable-domain searches are
     * unaffected. The callback receives `(event, domain, moreComing)`.
     * @param callback Called for each result with event name, domain string, and whether more results are expected
     * @returns self, for chaining
     */
    findRegistrationDomains(callback: (event: string, domain: string, moreComing: boolean) => void): HSBonjourSearch;

    /**
     * Stops all active searches. Safe to call when no search is active.
     * @returns self, for chaining
     */
    stop(): HSBonjourSearch;

    /**
     * A unique identifier for this search object.
     */
    readonly identifier: string;

    /**
     * Whether to search over peer-to-peer Bluetooth/Wi-Fi in addition to
     * standard network interfaces. Defaults to `false`.
     */
    includesPeerToPeer: boolean;

}

/**
 * A discovered Bonjour service record. Call `resolve()` to look up its
 * hostname, port, and addresses.
 *
 * Instances are delivered by an `HSBonjourSearch` callback. Call `resolve()`
 * to discover their hostname, port, and addresses, and optionally `monitor()`
 * to watch for TXT record changes.
 *
 * ## Callback events
 *
 * | Method | Event | Extra data |
 * |--------|-------|------------|
 * | `resolve()` | `"resolved"` | _(none)_ |
 * | `resolve()` | `"stopped"` | _(none)_ |
 * | `resolve()` | `"error"` | error message string |
 * | `monitor()` | `"txtRecord"` | updated TXT record dict |
 */
declare class HSBonjourService {
    /**
     * Resolves the hostname, port, addresses, and TXT record of this service.
     *
     * The callback is called with `(event)` or `(event, errorMessage)`:
     * - `"resolved"` — resolution complete; read `hostname`, `port`, `addresses`, `txtRecord`
     * - `"stopped"` — resolution stopped before completing
     * - `"error"` — resolution failed; error message in second argument
     * @remarks A resolving or monitored service, and its callbacks, stay alive until that finishes or is stopped, even if you don't keep a reference to it
     * @param timeout seconds before giving up; pass `0` for no timeout
     * @param callback Called on status changes with event name and optional error message
     * @returns self, for chaining
     */
    resolve(timeout: number, callback: (event: string, error?: string) => void): HSBonjourService;

    /**
     * Starts monitoring the TXT record for changes. The callback fires whenever
     * the TXT record is updated.
     *
     * Call `stopMonitoring()` to unsubscribe.
     * @param callback Called when TXT data changes with the updated record
     * @returns self, for chaining
     */
    monitor(callback: (txtRecord: Record<string, string>) => void): HSBonjourService;

    /**
     * Stops any active resolution.
     * @returns self, for chaining
     */
    stop(): HSBonjourService;

    /**
     * Stops TXT record monitoring started by `monitor()`.
     * @returns self, for chaining
     */
    stopMonitoring(): HSBonjourService;

    /**
     * Returns a plain object describing this service, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the values of the service's properties of the same names. `hostname` and `txtRecord` are `null` until the service has been resolved
     */
    toJSON(): {name: string, type: string, domain: string, hostname: string | null, port: number, addresses: string[], txtRecord: Record<string, string> | null, includesPeerToPeer: boolean};

    /**
     * A unique identifier assigned to this service object.
     */
    readonly identifier: string;

    /**
     * The service name (e.g. `"My Web Server"`).
     */
    readonly name: string;

    /**
     * The service type string (e.g. `"_http._tcp."`).
     */
    readonly type: string;

    /**
     * The mDNS domain (almost always `"local."`).
     */
    readonly domain: string;

    /**
     * The resolved hostname, or `null` before `resolve()` completes.
     */
    readonly hostname: string | null;

    /**
     * The service port. `-1` until `resolve()` completes.
     */
    readonly port: number;

    /**
     * IP address strings (IPv4 and/or IPv6) populated after `resolve()` completes.
     */
    readonly addresses: string[];

    /**
     * The TXT record as a `{key: value}` object, or `null` if none is available.
     * Populated after `resolve()` completes or when updated via `monitor()`.
     */
    readonly txtRecord: Record<string, string> | null;

    /**
     * Whether peer-to-peer Bluetooth/Wi-Fi is included in resolution.
     */
    includesPeerToPeer: boolean;

}

/**
 * Module for discovering and interacting with camera devices.
 *
 * This module lets you enumerate cameras, capture still images, and react to
 * device connect/disconnect events in real time.
 *
 * Camera access requires user permission. Call `hs.permissions.requestCamera()`
 * before using ``captureImage()`` or reading ``isInUse``.
 *
 * ## Enumerating cameras
 *
 * ```javascript
 * const cameras = hs.camera.all()
 * cameras.forEach(cam => {
 *     console.log(cam.name + " — " + (cam.isInUse ? "in use" : "idle"))
 * })
 * ```
 *
 * ## Finding a specific camera
 *
 * ```javascript
 * const cam = hs.camera.findByName("FaceTime HD Camera")
 * if (cam) {
 *     cam.captureImage()
 *         .then(img => img.saveToFile("/tmp/snapshot.png"))
 *         .catch(err => console.error("Capture error: " + err))
 * }
 * ```
 *
 * ## Watching for connect / disconnect events
 *
 * ```javascript
 * hs.camera.on("connected", camera => console.log("Camera connected: " + camera.name))
 * hs.camera.on("disconnected", camera => console.log("Camera disconnected: " + camera.name))
 * ```
 *
 * ## Watching a camera's in-use state
 *
 * ```javascript
 * const cam = hs.camera.all()[0]
 * cam.on(() => {
 *     console.log(cam.name + " is now " + (cam.isInUse ? "in use" : "idle"))
 * })
 * ```
 */
declare namespace hs.camera {
    /**
     * All video camera devices currently connected to the system.
     * @returns An array of `HSCamera` objects
     */
    function all(): HSCamera[];

    /**
     * Find the first camera whose name matches the given string.
     * @param name The device name to search for (exact match)
     * @returns An `HSCamera` if found, `null` otherwise
     */
    function findByName(name: string): HSCamera | null;

    /**
     * Find the camera with the given unique identifier.
     * @param uid The device UID to search for
     * @returns An `HSCamera` if found, `null` otherwise
     */
    function findByUID(uid: string): HSCamera | null;

    /**
     * Register a listener for camera device connect/disconnect events.
     * @param event The event to listen for
     * @param listener Called with the affected camera when a matching event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSCameraEvent, listener: (camera: HSCamera) => void): void;

    /**
     * Remove a previously registered camera device event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSCameraEvent, listener: (camera: HSCamera) => void): void;

    /**
     * Register a listener that fires at most once for a camera device event.
     * @param event The event to listen for
     * @param listener Called the next time a matching event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSCameraEvent, listener: (camera: HSCamera) => void): void;

}

/**
 * A camera device attached to the system.
 *
 * Obtain instances via the ``hs.camera`` module — do not instantiate directly.
 *
 * ## Reading camera properties
 *
 * ```javascript
 * const cam = hs.camera.all()[0]
 * console.log(cam.name + " uid=" + cam.uid + " inUse=" + cam.isInUse)
 * ```
 *
 * ## Watching for in-use state changes
 *
 * ```javascript
 * const cam = hs.camera.all()[0]
 * const fn = (isInUse) => {
 *     console.log(cam.name + " is now " + (isInUse ? "in use" : "not in use"))
 * }
 * cam.on(fn)
 * // later…
 * cam.off(fn)
 * ```
 *
 * ## Capturing a still image
 *
 * ```javascript
 * const cam = hs.camera.all()[0]
 * cam.captureImage()
 *     .then(img => img.saveToFile("/tmp/shot.png"))
 *     .catch(err => console.error("Capture failed: " + err))
 * ```
 */
declare class HSCamera {
    /**
     * Register a listener that fires whenever this camera's in-use state changes.
     *
     * The listener receives one argument: a boolean that is `true` when the camera
     * starts being used and `false` when it is released. A camera only has one kind
     * of event, so unlike the module-level watchers there is no event name to pass.
     * @param listener A JavaScript function called with `true` when the camera starts being used and `false` when released
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(listener: (isInUse: boolean) => void): void;

    /**
     * Remove a previously registered per-camera in-use listener.
     * @param listener The function originally passed to ``on(_:)``
     */
    off(listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once, the next time this camera's in-use state changes.
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(listener: (isInUse: boolean) => void): void;

    /**
     * Capture a still image from this camera.
     *
     * Camera permission must be granted via `hs.permissions.requestCamera()` before calling
     * this method. The returned `HSImage` can be saved, displayed in a UI element, or
     * passed to other image-processing APIs.
     * @returns A Promise that resolves to an `HSImage`, or rejects on error
     */
    captureImage(): Promise<HSImage>;

    /**
     * The persistent unique identifier for this camera.
     */
    readonly uid: string;

    /**
     * The human-readable name of this camera (e.g. `"FaceTime HD Camera"`).
     */
    readonly name: string;

    /**
     * Whether this camera is currently being used by any application.
     *
     * Queries the underlying CoreMediaIO device state each time it is read.
     */
    readonly isInUse: boolean;

}

/**
 * An event name for `hs.camera.on()`, `hs.camera.off()` and `hs.camera.once()`
 *
 * - `"connected"`: A camera was connected
 * - `"disconnected"`: A camera was disconnected
 */
type HSCameraEvent = "connected" | "disconnected";

/**
 * # hs.canvas
 *
 * **A low-level, absolutely-positioned drawing surface**
 *
 * `hs.canvas` mirrors v1 Hammerspoon's `hs.canvas` module: elements are plain JS
 * objects (mirroring v1's Lua tables) describing shapes (`rectangle`, `circle`,
 * `oval`, `text`) with a `fill`/`stroke`/`strokeAndFill`/`clip`/`build`/`skip` action
 * pipeline. This is a different tool from `hs.ui`, which is a SwiftUI stack/layout
 * builder for app-like interfaces -- reach for `hs.canvas` when you need absolute
 * positioning, clipped/composited shapes, or direct window-level/Spaces control.
 *
 * ## Coordinates
 *
 * A canvas's **window position** (`create({x, y, w, h})`, `frame()`, `setFrame()`,
 * `topLeft()`) uses the same screen coordinates as `hs.screen`, `hs.window` and
 * `hs.ui.window`: `y = 0` is the *top* of the primary screen, and `y` increases downward.
 * You can pass a window's or screen's `frame` straight to `create()` or `setFrame()`.
 *
 * **Element content** positioned *inside* a canvas -- every `frame`, `center`, and
 * `coordinates` value you pass to `appendElements()` and friends -- is relative to the
 * canvas: `{x: 0, y: 0}` is the canvas's top-left corner, and `y` increases downward.
 *
 * ## Example: a rounded screen corner overlay
 * ```javascript
 * const radius = 12
 * const corner = hs.canvas.create({x: 0, y: 0, w: radius, h: radius})
 * corner.appendElements([
 *     { action: "build", type: "rectangle" },
 *     { action: "clip", type: "circle", center: {x: radius, y: radius}, radius: radius, reversePath: true },
 *     { action: "fill", type: "rectangle", fillColor: { alpha: 1 } },
 *     { type: "resetClip" }
 * ])
 * corner.levelValue(hs.canvas.windowLevels.screenSaver + 1)
 * corner.behavior("canJoinAllSpaces")
 * corner.show()
 * ```
 */
declare namespace hs.canvas {
    /**
     * Create a new canvas
     *
     * Named `create()` rather than v1's `new()` -- `new` cannot be used as a
     * JavaScriptCore-exported method name (it collides with the JS `new` operator
     * keyword at the bridging layer), and this codebase's conventions additionally
     * forbid method names starting with `new`/`alloc`/`copy` (an ARC/ObjC hazard).
     * @param rect The canvas window's frame: an HSRect (e.g. a window's or screen's `frame`) or a `{x, y, w, h}` dictionary, with `y = 0` at the top of the primary screen
     * @returns A new HSCanvas, not yet shown
     */
    function create(rect: HSRect | {x: number, y: number, w: number, h: number}): HSCanvas;

    /**
     * Animate changes to one or more canvases
     *
     * Calls `changes` straight away, and animates every change it makes to a canvas from
     * its current value to the new one, over `options.duration` seconds. The changes can be
     * to any number of elements, on any number of canvases, and all animate together.
     *
     * Inside `changes`, these animate:
     * - element attributes set with `setElementAttribute()`, `assignElement()` (each attribute
     *   that differs), `rotateElement()`, `rotateElementAroundPoint()` and
     *   `setElementTransformation()`: `frame`, `center`, `radius`, `coordinates` (with the same
     *   number of points), `rotation`, `rotationPoint`, `transformation`, `strokeWidth`,
     *   `startAngle`, `endAngle`, `roundedRectRadii`, `textSize`, `imageAlpha`, `canvasAlpha`,
     *   `fillColor`, `strokeColor`, `textColor`, `fillGradientColors` (with the same number of
     *   colors), `fillGradientAngle`, `fillGradientCenter` and `shadow`
     * - `setTransformation()` and `clearTransformation()`
     * - the window, with `setFrame()`, `setTopLeft()`, `setSize()` and `setAlpha()`, while the
     *   canvas is showing
     *
     * Everything else (e.g. `text`, `type`, `action`, or adding and removing elements) changes
     * immediately, as it does outside `animate()`. A number and a percentage animate between
     * each other (e.g. a `frame` width of `"100%"` to `50`).
     *
     * Getters return the new values as soon as `changes` returns, not the values being drawn
     * part way through the animation. Mouse tracking follows what's drawn.
     *
     * Changing an attribute that's already animating (inside or outside another `animate()`)
     * replaces that animation, starting from where it had got to on screen. Calls can be
     * nested: changes inside a nested call use its options.
     *
     * If `changes` throws, the error propagates to the caller, and the changes made before
     * the error still animate.
     * @param options `{duration, curve}`. `duration` is in seconds (default 0.25; 0 makes the changes without animating them). `curve` is `"linear"`, `"easeIn"`, `"easeOut"`, `"easeInOut"` (the default), or a cubic bezier `[x1, y1, x2, y2]` like CSS's `cubic-bezier()`, with `x1` and `x2` between 0 and 1
     * @param changes A function that changes canvases
     * @returns A Promise that resolves once the animation has finished: `true` if every change ran to completion, or `false` if any was interrupted (by another change to the same attribute, its element or attribute being removed, or its canvas being destroyed)
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function animate(options: {duration?: number, curve?: "linear" | "easeIn" | "easeOut" | "easeInOut" | [number, number, number, number]}, changes: () => void): Promise<boolean>;

    /**
     * Named window levels, exposed as raw numeric values (not opaque strings) so
     * scripts can do arithmetic on them, matching v1 behavior.
     */
    const windowLevels: Record<string, number>;

    /**
     * Named window Spaces/Exposé collection behaviors, exposed as raw numeric bit values.
     */
    const windowBehaviors: Record<string, number>;

    /**
     * Named compositing/blend rules usable as an element's `compositeRule` attribute.
     */
    const compositeTypes: Record<string, string>;

}

/**
 * # HSCanvas
 *
 * A single canvas window: an absolutely-positioned, low-level drawing surface
 * mirroring v1 Hammerspoon's `hs.canvas`. Elements are plain JS objects (matching
 * v1's Lua tables) added with `appendElements()` and mutated in place with
 * `setElementAttribute()`/`elementAttribute()`. Supports the same `fill`/`stroke`/
 * `strokeAndFill`/`clip`/`build`/`skip` action pipeline as v1, including the
 * `build`+`clip`+`reversePath` technique used to punch holes in shapes (see
 * `hs.canvas.windowLevels`/`hs.canvas.windowBehaviors` for the window-level/Spaces
 * controls needed alongside this for overlay-style canvases).
 *
 * ## Example
 * ```javascript
 * const c = hs.canvas.create({x: 100, y: 100, w: 200, h: 200})
 * c.appendElements([
 *     { type: "rectangle", action: "fill", fillColor: { red: 0.2, green: 0.5, blue: 0.9, alpha: 1 } }
 * ])
 * c.show()
 * ```
 */
declare class HSCanvas {
    /**
     * Show the canvas window, optionally fading it in
     *
     * A fade goes from fully transparent up to the canvas's `alpha()`. Calling `show()`,
     * `hide()` or `destroy()` while a fade is running replaces that fade, so showing a
     * canvas that is fading out of `hide()` brings it back. A canvas that has been
     * destroyed can't be shown again, even while it is still fading out.
     * @remarks A shown canvas stays on screen, with its callbacks, until it's hidden or destroyed, even if you don't keep a reference to it
     * @param fadeInTime The number of seconds to fade the canvas in over. Defaults to `0`, which shows it immediately
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    show(fadeInTime?: number): HSCanvas;

    /**
     * Hide the canvas window, optionally fading it out (elements and window config are preserved while you keep a reference to it)
     *
     * The canvas keeps its callbacks, and `isShowing()` stays `true`, until a fade-out
     * has finished. Afterwards its `alpha()` is unchanged, so the next `show()` brings it
     * back at the same opacity. Hiding a canvas that has been destroyed does nothing.
     * @param fadeOutTime The number of seconds to fade the canvas out over. Defaults to `0`, which hides it immediately
     * @returns Self for chaining
     */
    hide(fadeOutTime?: number): HSCanvas;

    /**
     * Destroy the canvas window and release its resources, optionally fading it out first
     *
     * This releases the canvas's window, callbacks and elements (including any images
     * they hold) straight away, rather than when the canvas is garbage collected. A
     * destroyed canvas is finished with: from the moment `destroy()` is called, calling
     * `show()`, `appendElements()`, `insertElement()`, `assignElement()`,
     * `replaceElements()`, `mouseCallback()`, `draggingCallback()` or `duplicate()` on it
     * throws an error, and `imageFromCanvas()` returns `null`.
     *
     * Named `destroy()` rather than v1's `delete()` -- `delete` cannot be used as a
     * JavaScriptCore-exported method name in this codebase's bridging layer.
     * @param fadeOutTime The number of seconds to fade the canvas out over before destroying it. Defaults to `0`, which destroys it immediately
     */
    destroy(fadeOutTime?: number): void;

    /**
     * The opacity of the canvas window
     * @returns The opacity, from `0` (fully transparent) to `1` (fully opaque)
     */
    alpha(): number;

    /**
     * Set the opacity of the whole canvas window
     *
     * This is the opacity `show()` fades in to, and that a hidden canvas comes back at.
     * @param alpha The opacity, from `0` (fully transparent) to `1` (fully opaque). Values outside that range are clamped
     * @returns Self for chaining
     */
    setAlpha(alpha: number): HSCanvas;

    /**
     * Whether the canvas window is currently ordered onto the screen
     * @returns `true` if the canvas has been shown and not hidden or destroyed
     */
    isShowing(): boolean;

    /**
     * Whether the canvas is showing AND at least partially visible (not fully occluded or off-screen)
     * @returns `true` if the canvas is showing and at least partially on-screen
     */
    isVisible(): boolean;

    /**
     * Whether the canvas is hidden behind other windows, or off-screen entirely
     * @returns `true` if the canvas is showing but fully occluded or off-screen
     */
    isOccluded(): boolean;

    /**
     * The canvas window's current position and size
     * @returns A `{x, y, w, h}` dictionary, in the same screen coordinates as `create()` and `hs.screen` (`y = 0` at the top of the primary screen)
     */
    frame(): {x: number, y: number, w: number, h: number};

    /**
     * Move and/or resize the canvas window
     * @param rect An HSRect (e.g. a window's or screen's `frame`) or a `{x, y, w, h}` dictionary, in the same screen coordinates as `hs.screen` and `hs.window`. Any keys left out of a dictionary keep their current value
     * @returns Self for chaining
     */
    setFrame(rect: HSRect | {x?: number, y?: number, w?: number, h?: number}): HSCanvas;

    /**
     * The canvas window's current top-left corner
     *
     * This is the same point as `frame()`'s `x`/`y`.
     * @returns An `{x, y}` dictionary
     */
    topLeft(): {x: number, y: number};

    /**
     * Move the canvas window without changing its size
     * @param point An HSPoint or an `{x, y}` dictionary giving the new top-left corner. Any keys left out of a dictionary keep their current value
     * @returns Self for chaining
     */
    setTopLeft(point: HSPoint | {x?: number, y?: number}): HSCanvas;

    /**
     * The canvas window's current size
     * @returns A `{w, h}` dictionary
     */
    size(): {w: number, h: number};

    /**
     * Resize the canvas window without moving its top-left corner
     * @param dimensions A `{w, h}` dictionary. Any keys left out keep their current value
     * @returns Self for chaining
     */
    setSize(dimensions: {w?: number, h?: number}): HSCanvas;

    /**
     * Set the window level by name
     * @param name A level name from `hs.canvas.windowLevels` (e.g. `"floating"`, `"screenSaver"`)
     * @returns Self for chaining
     */
    level(name: string): HSCanvas;

    /**
     * Set the window level to a raw numeric value
     *
     * Split out from `level(_:)` (rather than accepting a string-or-number union)
     * because JSExport parameters must have a single concrete type -- see
     * `hs.canvas.windowLevels`, which exposes raw numeric values (not opaque name
     * strings) so scripts can do arithmetic on them, matching v1 behavior.
     * @param value A raw numeric window level
     * @returns Self for chaining
     */
    levelValue(value: number): HSCanvas;

    /**
     * Set the window's Spaces/Exposé collection behavior to a single named behavior
     * @param name A behavior name from `hs.canvas.windowBehaviors` (e.g. `"canJoinAllSpaces"`)
     * @returns Self for chaining
     */
    behavior(name: string): HSCanvas;

    /**
     * Set the window's Spaces/Exposé collection behavior to a combination of named behaviors
     *
     * Throws if the behavior combines flags AppKit treats as mutually exclusive (e.g.
     * `canJoinAllSpaces` with `moveToActiveSpace`), leaving the current behavior unchanged.
     * Unknown names are logged and ignored.
     * @param names Behavior names from `hs.canvas.windowBehaviors`, combined together
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    behaviorList(names: string[]): HSCanvas;

    /**
     * Set the window's Spaces/Exposé collection behavior to a raw bitmask
     *
     * Throws if the behavior combines flags AppKit treats as mutually exclusive (e.g.
     * `canJoinAllSpaces` with `moveToActiveSpace`), leaving the current behavior unchanged.
     * @param value A raw `NSWindow.CollectionBehavior` bitmask
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    behaviorValue(value: number): HSCanvas;

    /**
     * Set whether clicking the canvas activates the Hammerspoon app
     *
     * A canvas that isn't click-activating is also the only kind that can appear over another
     * application's fullscreen window while Hammerspoon shows a Dock icon. Without a Dock icon,
     * any canvas can, as long as its `behavior()` lets it join that Space (e.g. `canJoinAllSpaces`).
     * @param flag Pass `false` to prevent clicks on the canvas from bringing the app forward
     * @returns Self for chaining
     */
    clickActivating(flag: boolean): HSCanvas;

    /**
     * Set whether the canvas window ignores all mouse events, passing clicks through to whatever is behind it
     *
     * This is a capability beyond v1's `hs.canvas` API surface (not a literal v1 method
     * name) -- v1 has no direct equivalent for full click pass-through.
     * @param flag Pass `true` to make the canvas fully click-through
     * @returns Self for chaining
     */
    ignoreMouseEvents(flag: boolean): HSCanvas;

    /**
     * Append one or more elements to the end of the canvas
     *
     * Element `frame`/`center`/`coordinates` values are relative to the canvas itself:
     * `{x: 0, y: 0}` is the canvas's top-left corner, and `y` increases downward.
     * @param elements The elements to add
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    appendElements(elements: HSCanvasElement[]): HSCanvas;

    /**
     * Insert an element at a specific index
     * @param element The element to insert
     * @param index The index to insert at (clamped to the valid range)
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    insertElement(element: HSCanvasElement, index: number): HSCanvas;

    /**
     * Replace the element at an index, or append if the index equals the current element count
     * @param element The replacement element
     * @param index The index to replace
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    assignElement(element: HSCanvasElement, index: number): HSCanvas;

    /**
     * Remove the element at a specific index
     * @param index The index to remove
     * @returns Self for chaining
     */
    removeElement(index: number): HSCanvas;

    /**
     * Remove the last element
     * @returns Self for chaining
     */
    removeLastElement(): HSCanvas;

    /**
     * Replace all elements on the canvas
     * @param elements The new full element list
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    replaceElements(elements: HSCanvasElement[]): HSCanvas;

    /**
     * The number of elements on the canvas
     * @returns The current element count
     */
    elementCount(): number;

    /**
     * All elements currently on the canvas
     * @returns The canvas's elements
     */
    canvasElements(): HSCanvasElement[];

    /**
     * The attribute keys present on an element
     * @param index The element index
     * @returns Array of attribute key names
     */
    elementKeys(index: number): string[];

    /**
     * Get a single attribute value from an element
     *
     * Returns `Any?` (mirroring `hs.userdefaults.get()`) rather than a concrete Swift
     * type because an element attribute's value is genuinely heterogeneous -- a
     * string, number, boolean, nested object, or array, matching v1's dynamically-typed
     * Lua table values.
     * @param index The element index
     * @param key The attribute key
     * @returns The attribute's current value, or `null` if not set
     */
    elementAttribute(index: number, key: string): any | null;

    /**
     * Set a single attribute value on an element
     * @param index The element index
     * @param key The attribute key
     * @param value The value to assign
     * @returns Self for chaining
     */
    setElementAttribute(index: number, key: string, value: any): HSCanvas;

    /**
     * Remove a single attribute from an element
     * @param index The element index
     * @param key The attribute key to remove
     * @returns Self for chaining
     */
    removeElementAttribute(index: number, key: string): HSCanvas;

    /**
     * The smallest rectangle enclosing an element's rendered shape
     * @param index The element index
     * @returns A `{x, y, w, h}` dictionary
     */
    elementBounds(index: number): {x: number, y: number, w: number, h: number};

    /**
     * The smallest size that can fully render a string of text, using the font attributes
     * (`textFont`/`textSize`/`textWeight`/`textDesign`/`textItalic`) of an element, of an
     * attributes object, or the defaults
     *
     * Mirrors v1's `hs.canvas:minimumTextSize([index], text)`. It can be called three ways:
     * - `minimumTextSize(index, text)` measures with the font attributes of the element at
     *   `index`. Any element type works; attributes it doesn't set use their defaults.
     * - `minimumTextSize(attributes, text)` measures with the font attributes in a plain
     *   object, so text can be measured before any element exists.
     * - `minimumTextSize(text)` measures with the default font attributes (the system font
     *   at size 27, as a text element with no font attributes would be drawn).
     *
     * Multi-line strings (separated by `\n`) are measured correctly -- the height covers every
     * line and the width is the longest line's width, not a fixed single-line size.
     * @param source The index of an element whose font attributes to measure with, an object of font attributes, or the string to measure (to use the default font attributes)
     * @param text The string to measure -- it doesn't need to match the element's own `text`. Omitted when `source` is the string
     * @returns A `{w, h}` dictionary, or `{}` (with a warning logged) if `index` is out of bounds or the arguments are invalid
     */
    minimumTextSize(source: number | {textFont?: string, textSize?: number, textWeight?: string, textDesign?: string, textItalic?: boolean} | string, text?: string): {w: number, h: number} | {};

    /**
     * Set the callback fired for tracked mouse events
     *
     * Fires for elements with `trackMouseDown`/`trackMouseUp`/`trackMouseEnterExit`/
     * `trackMouseMove`/`trackRightMouseDown`/`trackRightMouseUp` set to `true` in their
     * element dictionary, and for whole-canvas regions enabled via `canvasMouseEvents()`
     * (delivered with id `"_canvas"`). `mouseDown`/`mouseUp` are the left button only;
     * the right button (or a Ctrl-click, the standard macOS secondary click) is reported
     * separately as `rightMouseDown`/`rightMouseUp`.
     * @param callback A JavaScript function called with the canvas, the event name (`"mouseDown"`/`"mouseUp"`/`"rightMouseDown"`/`"rightMouseUp"`/`"mouseEnter"`/`"mouseExit"`/`"mouseMove"`), the tracked element's id, and the event's x/y coordinates
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    mouseCallback(callback: (canvas: HSCanvas, message: string, id: any, x: number, y: number) => void): HSCanvas;

    /**
     * Enable whole-canvas mouse tracking for regions not covered by any individually
     * tracked element. Delivered through `mouseCallback()` with id `"_canvas"`.
     * @param down Track mouse-down events
     * @param up Track mouse-up events
     * @param enterExit Track mouse enter/exit events
     * @param move Track mouse-move events
     * @param rightDown Track right mouse-down events (defaults to `false`). Every call sets all six flags, so omitting this turns right mouse-down tracking off
     * @param rightUp Track right mouse-up events (defaults to `false`). Every call sets all six flags, so omitting this turns right mouse-up tracking off
     * @returns Self for chaining
     */
    canvasMouseEvents(down: boolean, up: boolean, enterExit: boolean, move: boolean, rightDown?: boolean, rightUp?: boolean): HSCanvas;

    /**
     * Rotate an element about its own bounding-box center
     * @param index The element index
     * @param angle The rotation angle, in degrees
     * @returns Self for chaining
     */
    rotateElement(index: number, angle: number): HSCanvas;

    /**
     * Rotate an element about a specific point
     * @param index The element index
     * @param angle The rotation angle, in degrees
     * @param point A `{x, y}` dictionary giving the pivot point
     * @returns Self for chaining
     */
    rotateElementAroundPoint(index: number, angle: number, point: {x?: number | string, y?: number | string}): HSCanvas;

    /**
     * Apply a raw 2D affine transformation matrix to a single element
     * @param index The element index
     * @param matrix A `{m11, m12, m21, m22, tX, tY}` matrix dictionary
     * @returns Self for chaining
     */
    setElementTransformation(index: number, matrix: {m11?: number, m12?: number, m21?: number, m22?: number, tX?: number, tY?: number}): HSCanvas;

    /**
     * Apply a raw 2D affine transformation matrix to the whole canvas
     * @param matrix A `{m11, m12, m21, m22, tX, tY}` matrix dictionary
     * @returns Self for chaining
     */
    setTransformation(matrix: {m11?: number, m12?: number, m21?: number, m22?: number, tX?: number, tY?: number}): HSCanvas;

    /**
     * Remove the whole-canvas transformation set by `setTransformation()`
     * @returns Self for chaining
     */
    clearTransformation(): HSCanvas;

    /**
     * Render the canvas's current contents to an image
     * @returns An HSImage snapshot of the canvas, or `null` if it could not be rendered or the canvas has been destroyed
     */
    imageFromCanvas(): HSImage | null;

    /**
     * Create an independent copy of this canvas, with the same frame, elements, and
     * window configuration
     *
     * Named `duplicate()` rather than v1's `copy()` -- this codebase's conventions
     * forbid method names starting with `copy` (an ARC/ObjC hazard), the same rule
     * that renamed `new()` to `create()`.
     * @returns A new HSCanvas
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    duplicate(): HSCanvas;

    /**
     * Set the accessibility subrole reported for this canvas's window
     *
     * By default a canvas reports AppKit's subrole for it with `.Hammerspoon` appended (e.g.
     * `AXUnknown.Hammerspoon`), so window managers don't treat it as an ordinary window.
     * @param subrole The accessibility subrole string, or `""` to go back to the default
     * @returns Self for chaining
     */
    setAccessibilitySubrole(subrole: string): HSCanvas;

    /**
     * Set a callback fired when files or text are dropped onto the canvas
     * @param callback Called with the dropped file paths, or a single-element array containing dropped text
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    draggingCallback(callback: (paths: string[]) => void): HSCanvas;

}

/**
 * One element drawn on a canvas. Only `type` is required; see the canvas guide for what each attribute does and which element types read it. Positions and sizes are numbers of points, or percentage strings such as `"50%"` of the canvas's size
 */
interface HSCanvasElement {
    /** The kind of element */
    type: "rectangle" | "circle" | "oval" | "arc" | "ellipticalArc" | "segments" | "points" | "text" | "image" | "canvas" | "resetClip";
    /** How the element's shape is drawn. Defaults to `"strokeAndFill"` */
    action?: "fill" | "stroke" | "strokeAndFill" | "build" | "clip" | "skip";
    /** A blend mode for this element only, one of the names in `hs.canvas.compositeTypes` */
    compositeRule?: string;
    /** Whether the element casts a shadow. Defaults to `false` */
    withShadow?: boolean;
    /** The shadow to cast when `withShadow` is `true`. A positive `offset` is right and down, in points. Defaults to `{blurRadius: 5, offset: {x: 5, y: 5}}`. If you set it, a missing `blurRadius`, `x` or `y` is `0`, and a missing `color` is black at one third opacity */
    shadow?: {blurRadius?: number, color?: string | HSColor | HSCanvasColor, offset?: {x?: number, y?: number}};
    /** Your own value for the element, passed back to mouse callbacks */
    id?: any;
    /** Report left mouse button presses on the element to the mouse callback */
    trackMouseDown?: boolean;
    /** Report left mouse button releases on the element to the mouse callback */
    trackMouseUp?: boolean;
    /** Report right mouse button presses on the element to the mouse callback */
    trackRightMouseDown?: boolean;
    /** Report right mouse button releases on the element to the mouse callback */
    trackRightMouseUp?: boolean;
    /** Report the mouse entering and leaving the element to the mouse callback */
    trackMouseEnterExit?: boolean;
    /** Report the mouse moving over the element to the mouse callback */
    trackMouseMove?: boolean;
    /** Degrees to rotate the element by, about `rotationPoint` */
    rotation?: number;
    /** The point to rotate about. Defaults to the centre of the element's bounds */
    rotationPoint?: {x?: number | string, y?: number | string};
    /** An affine transformation matrix, used instead of `rotation`. Missing entries are the identity matrix's */
    transformation?: {m11?: number, m12?: number, m21?: number, m22?: number, tX?: number, tY?: number};
    /** How overlapping parts of a built-up path are filled. Defaults to `"nonZero"` */
    windingRule?: "nonZero" | "evenOdd";
    /** The colour to fill the shape with */
    fillColor?: string | HSColor | HSCanvasColor;
    /** The colour to outline the shape with */
    strokeColor?: string | HSColor | HSCanvasColor;
    /** The width of the shape's outline */
    strokeWidth?: number;
    /** Fill with a gradient instead of `fillColor` */
    fillGradient?: "linear" | "radial";
    /** The gradient's colours, at least two, evenly spaced */
    fillGradientColors?: (string | HSColor | HSCanvasColor)[];
    /** The angle of a linear gradient, in degrees. Defaults to `0` */
    fillGradientAngle?: number;
    /** The centre of a radial gradient. Defaults to the centre of the shape's bounds */
    fillGradientCenter?: {x?: number | string, y?: number | string};
    /** The bounds of a `rectangle`, `oval`, `ellipticalArc`, `text`, `image` or `canvas`. Defaults to the whole canvas; a missing `x` or `y` is `0`, and a missing `w` or `h` is the canvas's */
    frame?: {x?: number | string, y?: number | string, w?: number | string, h?: number | string};
    /** The corner radius of a `rectangle` */
    roundedRectRadii?: number | {xRadius?: number, yRadius?: number};
    /** The centre of a `circle` or `arc`. Defaults to the centre of the canvas */
    center?: {x?: number | string, y?: number | string};
    /** The radius of a `circle` or `arc`. Defaults to half the canvas's shorter side */
    radius?: number | string;
    /** Reverse the direction of a `circle`'s path, to cut a hole with `build` and `clip` */
    reversePath?: boolean;
    /** Where an `arc` or `ellipticalArc` starts, in degrees. Defaults to `0` */
    startAngle?: number;
    /** Where an `arc` or `ellipticalArc` ends, in degrees. Defaults to `360` */
    endAngle?: number;
    /** Draw an `arc` or `ellipticalArc` clockwise. Defaults to `false` */
    arcClockwise?: boolean;
    /** Also draw the lines from an `arc`'s centre to its ends. Defaults to `false` */
    arcRadii?: boolean;
    /** The points of a `segments` or `points` element. `c1x`/`c1y`/`c2x`/`c2y` curve a segment into its point */
    coordinates?: {x?: number | string, y?: number | string, c1x?: number | string, c1y?: number | string, c2x?: number | string, c2y?: number | string}[];
    /** Join the last point of a `segments` element back to its first. Defaults to `false` */
    closed?: boolean;
    /** The text of a `text` element */
    text?: string;
    /** The text's font size. Defaults to `27` */
    textSize?: number;
    /** The text's colour. Defaults to black */
    textColor?: string | HSColor | HSCanvasColor;
    /** The PostScript name of the text's font, e.g. `"Menlo-Bold"` */
    textFont?: string;
    /** The text's weight, if `textFont` isn't set */
    textWeight?: "thin" | "ultraLight" | "light" | "regular" | "medium" | "semibold" | "bold" | "heavy" | "black";
    /** The design of the system font, if `textFont` isn't set */
    textDesign?: "monospaced" | "rounded" | "serif";
    /** Whether the text is italic */
    textItalic?: boolean;
    /** How the text is aligned. Defaults to `"natural"` */
    textAlignment?: "left" | "right" | "center" | "justified" | "natural";
    /** How text that doesn't fit is wrapped or cut. Defaults to `"wordWrap"` */
    textLineBreak?: "wordWrap" | "charWrap" | "clip" | "truncateHead" | "truncateMiddle" | "truncateTail";
    /** The image of an `image` element */
    image?: HSImage;
    /** The image's opacity. Defaults to `1` */
    imageAlpha?: number;
    /** How the image is scaled to its frame. Defaults to `"scaleProportionally"` */
    imageScaling?: "none" | "scaleToFit" | "scaleProportionally" | "shrinkToFit";
    /** Where the image sits in its frame. Defaults to `"center"` */
    imageAlignment?: "center" | "top" | "bottom" | "left" | "right" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
    /** The canvas a `canvas` element draws */
    canvas?: HSCanvas;
    /** The nested canvas's opacity. Defaults to `1` */
    canvasAlpha?: number;
}

/**
 * A colour as an object, as `hs.drawing.color` took them in Hammerspoon 1. Components are from `0` to `1`; ones you leave out are `0`, except `alpha`, which is `1`. The first of `list`/`name`, `hex`, `white` and `hue`/`saturation`/`brightness` that's present is used, otherwise `red`/`green`/`blue`
 */
interface HSCanvasColor {
    red?: number;
    green?: number;
    blue?: number;
    alpha?: number;
    hue?: number;
    saturation?: number;
    brightness?: number;
    white?: number;
    /** A hex colour, e.g. `"#4A90E2"` */
    hex?: string;
    /** The name of a system colour list, e.g. `"Apple"` */
    list?: string;
    /** The name of a colour in `list` */
    name?: string;
}

/**
 * # hs.chooser
 *
 * **A Spotlight-style chooser for presenting options to the user**
 *
 * `hs.chooser` lets you show a floating search panel that users can type into to filter and
 * select from a list of items. It's ideal for launchers, emoji pickers, command palettes, and
 * any interface where you want fast, keyboard-driven selection.
 *
 * ## Quick Start
 *
 * ```javascript
 * const chooser = hs.chooser.create()
 *
 * chooser.setChoices([
 *     { text: "Open Safari", subText: "Web browser", action: "safari" },
 *     { text: "Open Terminal", subText: "Command line", action: "terminal" }
 * ])
 *
 * chooser.onSelect = (item) => {
 *     if (item) console.log("Selected: " + item.text + " (" + item.action + ")")
 * }
 *
 * chooser.show()
 * ```
 *
 * ## Dynamic Choices
 *
 * For search-as-you-type filtering powered by your own data:
 *
 * ```javascript
 * const allApps = hs.application.runningApplications()
 *
 * chooser.setChoices((query) => {
 *     const q = query.toLowerCase()
 *     return allApps
 *         .filter(a => a.name.toLowerCase().includes(q))
 *         .map(a => ({ text: a.name, subText: a.bundleID }))
 * })
 * ```
 *
 * ## Async Choices (with debounce)
 *
 * For results fetched from an external source:
 *
 * ```javascript
 * let debounceTimer = null
 * let cachedResults = []
 *
 * chooser.setChoices(() => cachedResults)
 *
 * chooser.onQueryChange = (query) => {
 *     if (debounceTimer) debounceTimer.invalidate()
 *     debounceTimer = hs.timer.doAfter(0.05, () => {
 *         fetchFromAPI(query).then(results => {
 *             cachedResults = results
 *             chooser.refreshChoices()
 *         })
 *     })
 * }
 * ```
 */
declare namespace hs.chooser {
    /**
     * Create a new chooser.
     * @returns A new `HSChooser` object ready for configuration
     */
    function create(): HSChooser;

}

/**
 * A keyboard-driven floating chooser panel.
 *
 * Create via `hs.chooser.create()`. Configure choices, set callbacks, then call `.show()`.
 *
 * ## Choice format
 *
 * Each choice is a plain object with required `text` and optional `subText`, `image`, `valid`,
 * and `contextMenu` fields. All other fields are passed through to the `onSelect` callback unchanged.
 * Set `contextMenu: false` on a choice to show no context menu on its row.
 *
 * ```javascript
 * {
 *   text: "Open Safari", subText: "com.apple.Safari",
 *   image: HSImage.fromAppBundle("com.apple.Safari"), valid: true, myData: 42
 * }
 * ```
 *
 * ## Context menu
 *
 * A single right-click menu, set with `contextMenu`, is shared by every row (except choices with
 * `contextMenu: false`). When the user picks one of its entries, `onContextMenuSelect` is called
 * with the row's choice and the menu entry.
 *
 * ```javascript
 * chooser.contextMenu = [
 *   { title: "Open", id: "open" },
 *   { type: "divider" },
 *   { title: "Copy bundle ID", id: "copy" }
 * ]
 * chooser.onContextMenuSelect = (choice, menuItem) => {
 *   if (menuItem.id === "copy") hs.pasteboard.writeString(choice.subText)
 * }
 * ```
 *
 * ## Keyboard shortcuts
 *
 * - **Return** — confirm selection. Return with any modifiers does too, so `onSelect` can read
 *   `hs.eventtap.currentModifiers()` to offer alternative actions (e.g. Cmd-Return to copy instead of paste)
 * - **Escape** — dismiss (calls `onSelect` with `null`)
 * - **↑ / ↓** — move through results
 * - **Ctrl-N / Ctrl-P** — move through results (alternative to ↑ / ↓)
 * - **Page Up / Page Down** (or **Fn-↑ / Fn-↓**) — move through results a page (`visibleRows` rows) at a time
 * - **Home / End** (or **Fn-← / Fn-→**, **Cmd-↑ / Cmd-↓**) — jump to the first / last result
 * - **Cmd-1 ... Cmd-9, Cmd-0** — instantly select one of the first ten results
 * - **Tab** — alternate between selecting the whole query (so typing replaces it) and putting the cursor at its end
 *
 * While an input method (such as Japanese, Chinese or Korean) is composing text in the search field,
 * it gets these keys first: Return commits the text, Escape cancels it, and the arrow keys and Tab
 * move through its candidates. The query only includes text once the input method has committed it.
 */
declare class HSChooser {
    /**
     * Set the choices list. Pass a static array or a function:
     *
     * - **Array** — the chooser filters it automatically as the user types.
     * - **Function** — called with the current query string on every `refreshChoices()` and
     *   on show. The function is responsible for filtering; the chooser displays all items it returns.
     * @param choices An array of choices, or a function `(query) => [...]`
     * @returns Self for chaining
     */
    setChoices(choices: HSChooserChoice[] | ((query: string) => HSChooserChoice[])): HSChooser;

    /**
     * Re-apply filtering (static choices) or re-invoke the choices function (dynamic).
     * Call after updating an external data source in an async `onQueryChange` handler.
     * @returns Self for chaining
     */
    refreshChoices(): HSChooser;

    /**
     * Show the chooser.
     * @remarks A shown chooser, and its callbacks, stay alive until it's hidden, even if you don't keep a reference to it
     * @returns Self for chaining
     */
    show(): HSChooser;

    /**
     * Hide the chooser without making a selection. Restores focus to the previously active window.
     * @returns Self for chaining
     */
    hide(): HSChooser;

    /**
     * Programmatically confirm a selection.
     *
     * Omit `row` to confirm the currently highlighted row. Fires `onSelect` (or `onInvalid`
     * for rows with `valid: false`) and hides the chooser.
     * @param row Zero-based row index, or omit to use the current selection.
     * @returns Self for chaining
     */
    select(row?: number | null): HSChooser;

    /**
     * Returns the dict for the highlighted row, or for a specific row by index.
     * Returns `null` if the index is out of range or no choices are set.
     * @param row Zero-based row index, or omit to query the highlighted row.
     * @returns The row's choice, or `null`.
     */
    selectedRowContents(row?: number | null): HSChooserChoice | null;

    /**
     * Stable UUID string for this chooser instance.
     */
    readonly identifier: string;

    /**
     * The current text in the search field. Setting this from JS updates the display but
     * does not invoke the `onQueryChange` callback.
     */
    query: string;

    /**
     * Placeholder text shown in the empty search field (default: `"Search..."`).
     */
    placeholder: string;

    /**
     * Whether searches match against `subText` in addition to `text` (default: `false`).
     * Only applies when a static choices array is provided.
     */
    searchSubText: boolean;

    /**
     * When `true` and the query is non-empty but there are no matching choices, `onSelect`
     * is called with `{ text: <query> }` instead of `null` (default: `false`).
     */
    enableDefaultForQuery: boolean;

    /**
     * The zero-based index of the currently highlighted row (-1 when empty).
     */
    selectedRow: number;

    /**
     * Width of the chooser as a fraction of the main screen's width (default: `0.5` = 50 %).
     *
     * Changing it after the chooser has been shown resizes it about its centre. Setting `frame`
     * also updates it. Values that aren't finite, or aren't positive, are ignored.
     */
    width: number;

    /**
     * Maximum number of rows visible at once without scrolling (default: `10`).
     */
    visibleRows: number;

    /**
     * The chooser panel's frame on screen, in the same coordinates as `hs.window` and `hs.screen`
     * (y = 0 at the top of the primary screen, increasing downwards).
     *
     * Before the chooser is first shown, this is where it will appear: centred horizontally on the
     * main screen, a quarter of the way down it. It then stays wherever it was last placed.
     *
     * Setting `frame` moves the chooser so its top left corner is at `x`, `y`, and makes it `w`
     * points wide, updating `width` to match. `h` is ignored, since the chooser's height always
     * follows its rows (see `visibleRows`). Setting a frame whose values aren't finite, or whose
     * width isn't positive, does nothing.
     */
    frame: HSRect | null;

    /**
     * Background color of the chooser panel. When `nil` (the default), the panel uses
     * the system's translucent glass/material effect.
     *
     * If you set this to a solid or near-opaque color, also set `textColor`, `subTextColor`,
     * and `placeholderColor` to ensure readable contrast — they are not adjusted automatically.
     */
    backgroundColor: HSColor | null;

    /**
     * Corner radius of the chooser panel, in points (default: `14`).
     */
    cornerRadius: number;

    /**
     * Border color drawn around the chooser panel. When `nil` (the default), no border is drawn.
     */
    borderColor: HSColor | null;

    /**
     * Width of the border drawn around the chooser panel, in points (default: `1`).
     * Has no effect unless `borderColor` is also set.
     */
    borderWidth: number;

    /**
     * Color of each result row's main text. When `nil` (the default), the system's
     * primary label color is used.
     */
    textColor: HSColor | null;

    /**
     * Color of each result row's subtext. When `nil` (the default), the system's
     * secondary label color is used.
     */
    subTextColor: HSColor | null;

    /**
     * Color of the text the user types into the search field. When `nil` (the default),
     * the system's primary label color is used.
     */
    queryColor: HSColor | null;

    /**
     * Color of the placeholder text (and search icon) shown in an empty search field.
     * When `nil` (the default), the system's secondary label color is used.
     */
    placeholderColor: HSColor | null;

    /**
     * Background tint of the highlighted row. When `nil` (the default), a translucent
     * tint of the system accent color is used.
     */
    selectionColor: HSColor | null;

    /**
     * Font size of each result row's main text, in points (default: `14`). Changing this
     * also rescales the ⌘-digit shortcut hint shown on the first ten rows, and changes the
     * row height (and therefore the panel height) to fit. Must be a positive, finite number;
     * invalid values are ignored (with a warning logged).
     */
    textSize: number;

    /**
     * Font size of each result row's subtext, in points (default: `12`). Changing this
     * also changes the row height (and therefore the panel height) to fit. Must be a
     * positive, finite number; invalid values are ignored (with a warning logged).
     */
    subTextSize: number;

    /**
     * Font size of the search field's typed text and placeholder, in points (default: `20`).
     * Changing this also rescales the search icon, and changes the search bar height
     * (and therefore the panel height) to fit. Must be a positive, finite number; invalid
     * values are ignored (with a warning logged).
     */
    querySize: number;

    /**
     * `true` if the chooser panel is currently on screen.
     */
    readonly isVisible: boolean;

    /**
     * The window ID of the chooser panel while it's on screen, or `null` while it's hidden.
     *
     * The ID is the same one `hs.window` uses, so it can be passed to any function that takes a
     * window ID, such as `hs.window.snapshotForID()`.
     */
    readonly windowID: number | null;

    /**
     * Called when the user confirms a selection, or null to remove the handler.
     *
     * The argument is the chosen row object (the original dict you passed to `setChoices`,
     * with `text`, `subText`, `image`, `valid`, and any custom fields intact).
     * The argument is `null` when dismissed (Escape).
     */
    onSelect: ((item: HSChooserChoice | null) => void) | null;

    /**
     * Called on every keystroke with the new query string, or null to remove the handler.
     *
     * Use this to debounce expensive searches or trigger async data fetching.
     */
    onQueryChange: ((query: string) => void) | null;

    /**
     * Called when the selected row changes while the chooser is visible, or null to remove the handler.
     *
     * Use this to show something that depends on the selected row, such as a preview, and keep it
     * up to date as the user moves through the rows.
     *
     * The arguments are the new `selectedRow` and the row object (same shape as `onSelect`), or
     * `null` for the item when no rows match the query. It is called once when the chooser is
     * shown, then whenever the selection moves to a different row, or the row it is on changes
     * to a different choice: arrow keys, Page Up/Down, Home/End, a click, a new query, new
     * choices, or setting `selectedRow` from JavaScript.
     */
    onSelectionChange: ((row: number, item: HSChooserChoice | null) => void) | null;

    /**
     * Called after the panel becomes visible, or null to remove the handler.
     */
    onShow: (() => void) | null;

    /**
     * Called after the panel is hidden (for any reason: selection, Escape, or `hide()`), or null to remove the handler.
     */
    onHide: (() => void) | null;

    /**
     * Called when the user activates a row whose `valid` field is `false`, or null to remove the handler.
     * The chooser stays open; the argument is the row dict (same shape as `onSelect`).
     * If unset, activating an invalid row is silently ignored.
     */
    onInvalid: ((item: HSChooserChoice) => void) | null;

    /**
     * The right-click menu shown for every row (default: `[]`, no menu).
     *
     * Each entry is either `{ title: "..." }` for a menu item, or `{ type: "divider" }` for a
     * separator. Any other fields on an entry (e.g. an `id`) are passed back to
     * `onContextMenuSelect` unchanged, so one handler can tell the entries apart.
     *
     * A menu item can show a keyboard shortcut with a `shortcut` field: a string of modifier symbols
     * (`⌘` `⇧` `⌥` `⌃`) followed by one key, as the menu shows it (`"⇧⌘C"`, or just `"O"` for no
     * modifiers), or an object with the modifiers and key spelled out
     * (`{ mods: ["cmd", "shift"], key: "c" }`). Modifier and key names are the same as for
     * `hs.hotkey.bind()`.
     *
     * **A menu shortcut is not a system-wide hotkey**, nor a shortcut for the chooser: pressing it
     * chooses the item only while the context menu is open, and does nothing while it's closed.
     *
     * Rows whose choice has `contextMenu: false` show no menu, e.g. for a "Clear history" row.
     */
    contextMenu: HSChooserMenuItem[];

    /**
     * Called when the user picks an entry from the `contextMenu`, or null to remove the handler.
     *
     * `choice` is the row that was right-clicked (same shape as `onSelect`'s argument) and
     * `menuItem` is the `contextMenu` entry that was picked, with any custom fields intact.
     * The chooser stays open.
     */
    onContextMenuSelect: ((choice: HSChooserChoice, menuItem: HSChooserMenuItem) => void) | null;

}

/**
 * A row of a chooser
 */
interface HSChooserChoice {
    /** The row's main text, which the query is matched against */
    text: string;
    /** Smaller text shown under `text`, also matched against the query if `searchSubText` is `true` */
    subText?: string;
    /** An icon shown at the left of the row */
    image?: HSImage;
    /** `false` makes choosing the row call `onInvalid` instead of `onSelect`. Defaults to `true` */
    valid?: boolean;
    /** `false` shows no `contextMenu` for the row */
    contextMenu?: boolean;
    /** Any other fields, which are passed back to your callbacks unchanged */
    [key: string]: any;
}

/**
 * An entry of a chooser's `contextMenu`
 */
interface HSChooserMenuItem {
    /** The entry's label. Required unless `type` is `"divider"` */
    title?: string;
    /** Makes the entry a separator line */
    type?: "divider";
    /** A keyboard shortcut shown beside the entry, as for `HSMenuItem`. It only works while the menu is open */
    shortcut?: string | HSMenuShortcut;
    /** Any other fields, such as an `id`, which are passed back to `onContextMenuSelect` unchanged */
    [key: string]: any;
}

/**
 * Module for receiving and posting macOS distributed notifications.
 *
 * Distributed notifications are broadcast between processes through
 * `NSDistributedNotificationCenter`. Many applications announce their changes this way: for
 * example, Music posts `com.apple.Music.playerInfo` whenever its player changes state, with
 * details such as `Player State`, `Name` and `Artist` in the notification's `userInfo`.
 *
 * Notifications are delivered as soon as they're posted, even while Hammerspoon 2 is in the
 * background.
 */
declare namespace hs.distributednotifications {
    /**
     * Post a distributed notification, for other applications to receive.
     *
     * The notification is delivered immediately, even to applications that are in the
     * background.
     * @param name The name of the notification, e.g. `"com.example.myapp.somethingHappened"`
     * @param object An optional string identifying the sender, which observers receive as the notification's `object`
     * @param userInfo An optional object of extra information. Its values must be property list types: strings, numbers, booleans, Dates, arrays or objects of those types
     * @returns true if the notification was posted, false if the name was empty or `userInfo` contained a value that can't be sent
     */
    function post(name: string, object?: string | null, userInfo?: Record<string, any> | null): boolean;

    /**
     * Listen for a distributed notification.
     * @param name The name of the notification to listen for, e.g. `"com.apple.Music.playerInfo"`
     * @param listener Called with the notification's sender string (or null) and its userInfo object (empty if it has none) each time the notification is posted
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(name: string, listener: (object: string | null, userInfo: Record<string, any>) => void): void;

    /**
     * Stop listening for a distributed notification.
     * @param name The notification name originally passed to `on`
     * @param listener The function originally passed to `on`
     */
    function off(name: string, listener: (object: string | null, userInfo: Record<string, any>) => void): void;

    /**
     * Listen for the next posting of a distributed notification only.
     * @param name The name of the notification to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(name: string, listener: (object: string | null, userInfo: Record<string, any>) => void): void;

}

/**
 * Module for customising Hammerspoon's own Dock icon.
 *
 * The Dock icon is only shown when the "Show in" setting in Hammerspoon's Settings includes the Dock.
 *
 * ## Adding items to the Dock icon's menu
 *
 * ```js
 * hs.dockicon.setMenu([
 *     { title: "Reload config", fn: () => hs.reload() },
 *     { title: "-" },
 *     { title: "Open Console", fn: () => hs.openConsole() }
 * ])
 * ```
 */
declare namespace hs.dockicon {
    /**
     * Set extra items for the menu shown when the Dock icon is right-clicked (or Control-clicked, or held).
     *
     * The items appear above the Dock's own items (Options, Show All Windows, Hide and Quit).
     * Pass an array of menu item objects for a static menu, or a function that returns an array for a menu
     * populated each time it opens. The function receives one argument: the modifier keys held when the menu
     * opened, in the same form as `hs.eventtap.currentModifiers()`.
     *
     * The menu items are `HSMenuItem` objects, the same as for `HSMenuBarItem.setMenu()`. Their `shortcut` is
     * accepted so that the same items can be shared with `HSMenuBarItem.setMenu()`, but **the Dock ignores it**:
     * it draws the menu itself, shows no shortcuts, and pressing one does nothing. Menu shortcuts are never
     * system-wide hotkeys anyway; use `hs.hotkey.bind()` for those.
     *
     * The menu is removed when the config is reloaded.
     * @param menuOrFn Array of menu items, a function returning such an array, or null to remove the extra items
     */
    function setMenu(menuOrFn: HSMenuItem[] | ((modifiers: string[]) => HSMenuItem[]) | null): void;

}

/**
 * # hs.docs
 *
 * **Offline API documentation browser**
 *
 * Browse and query the Hammerspoon 2 API documentation from within the app.
 *
 * `hs.docs.show()` opens an `hs.ui.webview` window with the JS or TypeScript docs.
 * `hs.docs.get()` returns formatted plain-text documentation from the bundled `api.json`.
 */
declare namespace hs.docs {
    /**
     * Open the Hammerspoon 2 API documentation in a window
     *
     * If the documentation window is already open, it is brought to the front (and restored if
     * minimized) instead of opening another one. It navigates to the requested page if
     * `moduleName` is given, or if it isn't currently showing the requested docs (JS or TS);
     * otherwise it stays on whatever page it is showing.
     * @param moduleName Optional module to navigate to directly (e.g. `"hs.application"`). Omit to open the index page.
     * @param showTS Pass `true` to show TypeScript docs instead of JS docs
     */
    function show(moduleName?: string | null, showTS?: boolean): void;

    /**
     * Return documentation for a module, method, or property
     * @param identifier Dot-separated path such as `"hs.camera"` or `"hs.camera.all"`
     * @returns A plain-text summary of the item, or `null` if not found
     */
    function get(identifier: string): string | null;

    /**
     * Return the filesystem path to the bundled JS documentation directory
     * @returns Absolute path to the JS docs folder inside the app bundle, or `null`
     */
    function jsDocsPath(): string | null;

    /**
     * Return the filesystem path to the bundled TypeScript documentation directory
     * @returns Absolute path to the TS docs folder inside the app bundle, or `null`
     */
    function tsDocsPath(): string | null;

    /**
     * Return the contents of the bundled `api.json` file
     * @returns JSON string containing the full API specification, or `null`
     */
    function apiJSON(): string | null;

}

/**
 * Read calendar events, and read and change reminders, from the macOS Calendar and Reminders
 * databases (EventKit).
 *
 * Events need full access to calendars: call `hs.permissions.requestCalendars()` to ask for it,
 * and `hs.permissions.checkCalendars()` to see whether it has been granted. Reminders need access
 * to reminders, from `hs.permissions.requestReminders()` and `hs.permissions.checkReminders()`.
 * Every method here throws (or, for one that returns a Promise, rejects) while the access it
 * needs hasn't been granted.
 *
 * Events are `HSCalendarEvent` objects, and reminders are `HSReminder` objects.
 *
 * ## Finding meeting links for today
 * ```js
 * hs.eventkit.eventsToday().forEach(e => {
 *     const text = [e.location, e.notes, e.url].join(" ")
 *     const link = text.match(/https:\/\/[\w.-]*(zoom\.us|teams\.microsoft\.com)\/\S+/)
 *     if (link) console.log(e.title + ": " + link[0])
 * })
 * ```
 *
 * ## Adding a reminder and ticking it off
 * ```js
 * const r = hs.eventkit.createReminder({
 *     title: "Water the plants",
 *     dueDate: new Date(Date.now() + 3600000),
 *     alarmDates: [new Date(Date.now() + 3600000)]
 * })
 * // ...later
 * r.update({ isCompleted: true })
 * ```
 */
declare namespace hs.eventkit {
    /**
     * The calendars that hold events.
     *
     * Each entry is an object with `id`, `title` and `source` (the account, e.g. "iCloud") keys.
     * @returns An array of calendar objects
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function calendars(): {id: string, title: string, source: string | null}[];

    /**
     * The events that overlap a date range, sorted by start date.
     *
     * EventKit only searches up to four years at a time; a longer range is cut short.
     * @param start The start of the range
     * @param end The end of the range
     * @param calendarIDs The `id`s of the calendars to search (default: all of them)
     * @returns The events
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function events(start: Date, end: Date, calendarIDs?: string[] | null): HSCalendarEvent[];

    /**
     * The events in a date range whose title, location, notes or URL contain some text
     * (ignoring case), sorted by start date.
     * @param query The text to look for
     * @param start The start of the range
     * @param end The end of the range
     * @param calendarIDs The `id`s of the calendars to search (default: all of them)
     * @returns The events
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function search(query: string, start: Date, end: Date, calendarIDs?: string[] | null): HSCalendarEvent[];

    /**
     * The events that overlap today (from midnight to midnight, including any that have already
     * finished), sorted by start date.
     * @param calendarIDs The `id`s of the calendars to search (default: all of them)
     * @returns The events
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function eventsToday(calendarIDs?: string[] | null): HSCalendarEvent[];

    /**
     * The events that overlap tomorrow (from midnight to midnight), sorted by start date.
     * @param calendarIDs The `id`s of the calendars to search (default: all of them)
     * @returns The events
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function eventsTomorrow(calendarIDs?: string[] | null): HSCalendarEvent[];

    /**
     * The lists that hold reminders.
     *
     * Each entry is an object with `id`, `title`, `source` (the account, e.g. "iCloud") and
     * `isDefault` (whether new reminders go there unless told otherwise) keys.
     * @returns An array of reminder list objects
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function reminderLists(): {id: string, title: string, source: string | null, isDefault: boolean}[];

    /**
     * All reminders, completed or not.
     *
     * Sorted like `incompleteReminders()`.
     * @param listIDs The `id`s of the lists to search (default: all of them)
     * @returns A Promise resolving to the reminders
     */
    function reminders(listIDs?: string[] | null): Promise<HSReminder[]>;

    /**
     * The reminders that haven't been completed, sorted by due date (those without one last),
     * then by when they were created.
     * @param listIDs The `id`s of the lists to search (default: all of them)
     * @returns A Promise resolving to the reminders
     */
    function incompleteReminders(listIDs?: string[] | null): Promise<HSReminder[]>;

    /**
     * The reminders that were completed during a date range, sorted by when they were completed.
     * @param start The start of the range
     * @param end The end of the range
     * @param listIDs The `id`s of the lists to search (default: all of them)
     * @returns A Promise resolving to the reminders
     */
    function completedReminders(start: Date, end: Date, listIDs?: string[] | null): Promise<HSReminder[]>;

    /**
     * The reminder with an identifier, such as one saved from a reminder's `id` earlier.
     * @param id The reminder's `id`
     * @returns The reminder, or `null` if there isn't one with that `id`
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function reminder(id: string): HSReminder | null;

    /**
     * Creates and saves a new reminder.
     *
     * `properties` must have a `title`, and can have any of the other keys `HSReminder.update()`
     * takes. Without a `listID`, the reminder goes in the default list for new reminders.
     *
     * A due date doesn't produce a notification by itself; add `alarmDates` for that.
     * @param properties The new reminder's properties
     * @returns The new reminder
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function createReminder(properties: HSReminderChanges & {title: string}): HSReminder | null;

}

/**
 * An event from a calendar, as returned by `hs.eventkit.events()` and its relatives.
 *
 * Each property is read from the underlying calendar event when you access it, so fetching many
 * events is cheap even when you only look at a few of their properties. An event is a snapshot:
 * if it changes in Calendar after you fetched it, fetch it again to see the change.
 *
 * Don't create these yourself; they come from `hs.eventkit`.
 */
declare class HSCalendarEvent {
    /**
     * Returns a plain object holding all of the event's properties, for JSON serialisation.
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with every property of the event, with the values of its properties of the same names
     */
    toJSON(): {id: string, externalID: string | null, title: string, location: string | null, notes: string | null, url: string | null, startDate: Date, endDate: Date, occurrenceDate: Date | null, isAllDay: boolean, timeZone: string | null, isActive: boolean, isRecurring: boolean, isDetached: boolean, status: "none" | "confirmed" | "tentative" | "canceled", availability: "busy" | "free" | "tentative" | "unavailable" | "notSupported", calendarID: string | null, calendarTitle: string | null};

    /**
     * The event's identifier on this Mac.
     *
     * Every occurrence of a repeating event has the same `id`, so use it together with
     * `occurrenceDate` (or `startDate`) to tell occurrences apart.
     */
    readonly id: string;

    /**
     * The identifier the calendar server gives the event, which is the same on every device
     * but isn't guaranteed to be unique.
     */
    readonly externalID: string | null;

    /**
     * The event's title.
     */
    readonly title: string;

    /**
     * The event's location, which often holds a Zoom or Teams link.
     */
    readonly location: string | null;

    /**
     * The event's notes (its description), which often hold a meeting link.
     */
    readonly notes: string | null;

    /**
     * The URL attached to the event.
     */
    readonly url: string | null;

    /**
     * When the event starts.
     */
    readonly startDate: Date;

    /**
     * When the event ends.
     */
    readonly endDate: Date;

    /**
     * The original start of this occurrence of a repeating event, which stays the same if the
     * occurrence is moved.
     */
    readonly occurrenceDate: Date | null;

    /**
     * Whether this is an all-day event.
     */
    readonly isAllDay: boolean;

    /**
     * The event's time zone (e.g. `"Europe/London"`), or `null` for a floating event that
     * follows the Mac's time zone.
     */
    readonly timeZone: string | null;

    /**
     * Whether the event is happening now: from its start up to (but not including) its end, or
     * for an all-day event, at any time on the days it covers.
     *
     * This is worked out each time you read it, so a long-lived event object stays accurate.
     */
    readonly isActive: boolean;

    /**
     * Whether the event repeats.
     */
    readonly isRecurring: boolean;

    /**
     * Whether this occurrence of a repeating event has been changed from the rest.
     */
    readonly isDetached: boolean;

    /**
     * The event's status: `"none"`, `"confirmed"`, `"tentative"` or `"canceled"`.
     */
    readonly status: string;

    /**
     * How the event shows on a schedule: `"busy"`, `"free"`, `"tentative"`, `"unavailable"`,
     * or `"notSupported"` when its calendar doesn't support availability.
     */
    readonly availability: string;

    /**
     * The identifier of the event's calendar, as in `hs.eventkit.calendars()`.
     */
    readonly calendarID: string | null;

    /**
     * The title of the event's calendar.
     */
    readonly calendarTitle: string | null;

}

/**
 * A reminder from the Reminders app, as returned by `hs.eventkit.incompleteReminders()` and its
 * relatives.
 *
 * Each property is read from the underlying reminder when you access it. A reminder is a snapshot:
 * if it changes in Reminders after you fetched it, fetch it again to see the change.
 *
 * The properties are read-only; change a reminder with `update()`, which saves the change straight
 * away, and delete it with `remove()`.
 *
 * Don't create these yourself; they come from `hs.eventkit`, and `hs.eventkit.createReminder()`
 * makes new ones.
 */
declare class HSReminder {
    /**
     * Changes some of the reminder's properties and saves the change.
     *
     * The properties `changes` leaves out are left as they are.
     *
     * If anything in `changes` is invalid, or the change can't be saved, this throws and the
     * reminder is left as it was.
     * @param changes The properties to change
     * @returns The reminder, for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    update(changes: HSReminderChanges): HSReminder | null;

    /**
     * Deletes the reminder.
     *
     * The object keeps its properties afterwards, but it can't be updated or saved again.
     * @returns true once the reminder has been deleted
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    remove(): boolean;

    /**
     * Returns a plain object holding all of the reminder's properties, for JSON serialisation.
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with every property of the reminder, with the values of its properties of the same names
     */
    toJSON(): {id: string, externalID: string | null, title: string, notes: string | null, url: string | null, dueDate: Date | null, isAllDay: boolean, priority: "none" | "low" | "medium" | "high", isCompleted: boolean, completionDate: Date | null, alarmDates: Date[], isRecurring: boolean, listID: string | null, listTitle: string | null, creationDate: Date | null, lastModifiedDate: Date | null};

    /**
     * The reminder's identifier on this Mac, which `hs.eventkit.reminder()` finds it by.
     */
    readonly id: string;

    /**
     * The identifier the server gives the reminder, which is the same on every device but isn't
     * guaranteed to be unique.
     */
    readonly externalID: string | null;

    /**
     * The reminder's title.
     */
    readonly title: string;

    /**
     * The reminder's notes.
     */
    readonly notes: string | null;

    /**
     * The URL attached to the reminder.
     */
    readonly url: string | null;

    /**
     * When the reminder is due, or `null` if it has no due date. For a reminder that is due on a
     * day rather than at a time (see `isAllDay`), this is the start of that day.
     */
    readonly dueDate: Date | null;

    /**
     * Whether the reminder is due on a day, rather than at a particular time. Always `false` for a
     * reminder with no due date.
     */
    readonly isAllDay: boolean;

    /**
     * The reminder's priority: `"none"`, `"low"`, `"medium"` or `"high"`.
     */
    readonly priority: string;

    /**
     * Whether the reminder has been completed.
     */
    readonly isCompleted: boolean;

    /**
     * When the reminder was completed, or `null` if it hasn't been.
     */
    readonly completionDate: Date | null;

    /**
     * When the reminder's alerts go off. Only alerts at a set time are listed; Reminders can also
     * have alerts for arriving at or leaving a place, which `update()` leaves alone.
     *
     * A due date doesn't produce a notification by itself: add an alert for that.
     */
    readonly alarmDates: Date[];

    /**
     * Whether the reminder repeats.
     */
    readonly isRecurring: boolean;

    /**
     * The identifier of the reminder's list, as in `hs.eventkit.reminderLists()`.
     */
    readonly listID: string | null;

    /**
     * The title of the reminder's list.
     */
    readonly listTitle: string | null;

    /**
     * When the reminder was created.
     */
    readonly creationDate: Date | null;

    /**
     * When the reminder was last changed.
     */
    readonly lastModifiedDate: Date | null;

}

/**
 * Properties of a reminder to set, for `HSReminder.update()` and `hs.eventkit.createReminder()`
 */
interface HSReminderChanges {
    /** The reminder's title */
    title?: string;
    /** Its notes, or `null` to clear them */
    notes?: string | null;
    /** Its URL, or `null` to clear it */
    url?: string | null;
    /** When it's due, or `null` to clear it (which also clears `isAllDay`). Keeps the reminder's `isAllDay` unless that's set too */
    dueDate?: Date | null;
    /** `true` makes the reminder due on its due date's day, rather than at its time. Needs a due date */
    isAllDay?: boolean;
    /** Its priority */
    priority?: "none" | "low" | "medium" | "high";
    /** Whether it's done, which also sets or clears `completionDate` */
    isCompleted?: boolean;
    /** When to alert about it, replacing its timed alerts; `[]` removes them */
    alarmDates?: Date[];
    /** The ID of the list to put it in */
    listID?: string;
}

/**
 * Monitor and synthesise macOS input events: keyboard, mouse, and scroll wheel.
 *
 * All coordinate parameters use **Hammerspoon screen coordinates**: the origin `(0, 0)`
 * is at the top-left of the primary display and `y` increases downward, matching `hs.screen`.
 *
 * ## Tapping events
 *
 * ```js
 * const tap = hs.eventtap.addWatcher(
 *     [hs.eventtap.eventTypes.keyDown],
 *     (event) => {
 *         console.log("Key pressed: " + event.keyCode)
 *         return hs.eventtap.emit   // pass the event through
 *     }
 * )
 * tap.start()
 * ```
 *
 * ## Suppressing events
 *
 * Returning `hs.eventtap.consume` from the callback prevents the event from reaching
 * other applications:
 *
 * ```js
 * const blocker = hs.eventtap.addWatcher(
 *     [hs.eventtap.eventTypes.leftMouseDown],
 *     (event) => hs.eventtap.consume
 * )
 * blocker.start()
 * ```
 *
 * ## Sending events
 *
 * ```js
 * hs.eventtap.keyStroke(["cmd"], "c")
 * hs.eventtap.leftClick(500, 300)
 * ```
 *
 * Sending events needs the event-posting permission, which macOS keeps separate from Accessibility.
 * Without it, events are silently dropped and a warning is logged to the Console.
 * Check it with `hs.permissions.checkEventPosting()`.
 */
declare namespace hs.eventtap {
    /**
     * Create an event tap that calls a function for matching events. Call `.start()` to activate it.
     *
     * The callback receives an `HSEventTapEvent`. For modify taps (`listenOnly` omitted or false),
     * return `hs.eventtap.consume` (false) to suppress the event or `hs.eventtap.emit` (true)
     * to pass it through. For listen-only taps the callback's return value is ignored — events
     * are always delivered to other applications. Requires Accessibility permission.
     * @remarks event tap watchers will not be automatically destroyed by JavaScript garbage collection. You *MUST* call `removeWatcher()` if you want to dispose of a watcher.
     * @param types An array of event type integers from `hs.eventtap.eventTypes`
     * @param callback Function called for each matching event. The return value is only meaningful for modify taps.
     * @param listenOnly If true, the tap receives events but cannot modify or suppress them. Omit or pass false for a modify tap (the default).
     * @returns An HSEventTap watcher, or null if the tap could not be created
     */
    function addWatcher(types: number[], callback: (event: HSEventTapEvent) => boolean | undefined, listenOnly?: boolean): HSEventTap | null;

    /**
     * Stop and remove a previously created watcher
     * @param tap The HSEventTap returned by `addWatcher`
     */
    function removeWatcher(tap: HSEventTap): void;

    /**
     * Create a keyboard event
     *
     * If `mods` is given, the event carries exactly those modifiers, whatever modifier keys are
     * held when it's created. It is a single key event: to send a whole keystroke with modifiers to an
     * application, including the modifier key presses some applications need to see, use
     * `hs.eventtap.keyStroke(mods, key, app)`.
     * @param key A key name or character (e.g. "a", "space", "return", "f1"), resolved through the current keyboard layout (see `hs.keycodes.map`), or a numeric virtual key code
     * @param isDown true for key down, false for key up
     * @param mods An array of modifier names (e.g. ["cmd", "shift"]), as accepted by `hs.eventtap.keyStroke()`. Omit to keep the modifiers that are currently held.
     * @returns An HSEventTapEvent, or null if the key name is unknown
     */
    function makeKeyEvent(key: string | number, isDown: boolean, mods?: string[] | null): HSEventTapEvent | null;

    /**
     * Create a keyboard event using a raw key code
     *
     * If `mods` is given, the event carries exactly those modifiers, whatever modifier keys are
     * held when it's created.
     * @param keyCode A numeric virtual key code
     * @param isDown true for key down, false for key up
     * @param mods An array of modifier names (e.g. ["cmd", "shift"]), as accepted by `hs.eventtap.keyStroke()`. Omit to keep the modifiers that are currently held.
     * @returns An HSEventTapEvent
     */
    function makeKeyEventWithCode(keyCode: number, isDown: boolean, mods?: string[] | null): HSEventTapEvent | null;

    /**
     * Create a mouse event at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin of the primary
     * display, y increases downward), matching the values returned by `hs.screen`.
     * @param type An event type integer from hs.eventtap.eventTypes (e.g. leftMouseDown)
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     * @param button Mouse button number (0=left, 1=right, 2=middle)
     * @returns An HSEventTapEvent, or null if the event could not be created
     */
    function makeMouseEvent(type: number, x: number, y: number, button: number): HSEventTapEvent | null;

    /**
     * Create a scroll wheel event at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param deltaX Horizontal scroll amount in lines (positive = right)
     * @param deltaY Vertical scroll amount in lines (positive = down)
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     * @returns An HSEventTapEvent, or null if the event could not be created
     */
    function makeScrollWheelEvent(deltaX: number, deltaY: number, x: number, y: number): HSEventTapEvent | null;

    /**
     * Create a system key event, such as a media, volume or brightness key.
     *
     * Posting these behaves like pressing the key on an Apple keyboard, so media keys are routed
     * to whichever app macOS considers to be playing (including audio in a browser tab).
     * Synthetic brightness keys are ignored by some Macs and external displays; use `hs.screen`
     * to set brightness directly if they have no effect.
     * @param key A system key name from `hs.eventtap.systemKeys` (e.g. "PLAY", "SOUND_UP"), case-insensitive
     * @param isDown true for key down, false for key up
     * @returns An HSEventTapEvent, or null if the key name is unknown
     */
    function makeSystemKeyEvent(key: string, isDown: boolean): HSEventTapEvent | null;

    /**
     * Send a key down and key up event with optional modifier keys, optionally to a specific
     * application.
     *
     * A 5 ms pause is inserted between the key-down and key-up events to improve
     * compatibility with applications that miss very fast synthetic keystrokes.
     *
     * Without `app`, the keystroke is posted to the system, so it goes to whichever application
     * is frontmost. With `app`, it is delivered straight to that application, even if it's in the
     * background, without activating it. In that case the modifier keys are also pressed and
     * released around the key, as a real keyboard does, so applications that track modifier
     * key presses themselves see them held.
     * @param mods An array of modifier names (e.g. ["cmd", "shift"])
     * @param key A key name or character (e.g. "a", "space", "return"), resolved through the current keyboard layout (see `hs.keycodes.map`), or a numeric virtual key code, which always presses the same physical key
     * @param app The application to send the keystroke to. Omit, or pass null, to send it to the frontmost application.
     */
    function keyStroke(mods: string[], key: string | number, app?: HSApplication | null): void;

    /**
     * Type a string of characters as individual key events.
     *
     * Any Unicode text can be typed, including emoji, whatever the current keyboard layout.
     *
     * A 5 ms pause is inserted between each key-down and key-up event. This blocks the
     * calling thread (the main thread) for the duration of typing — for long strings,
     * prefer `keyStrokesAsync()` to avoid stalling the rest of Hammerspoon while typing.
     * @param text The string to type
     */
    function keyStrokes(text: string): void;

    /**
     * Type a string of characters as individual key events, without blocking the main thread.
     *
     * Types the same text as `keyStrokes()`, but the key events are posted from a background task,
     * so JavaScript execution and the rest of Hammerspoon continue running while typing proceeds.
     * There is no pause between the events, so this is also much faster. If an app misses
     * characters typed this quickly, use `keyStrokes()` instead.
     * @param text The string to type
     * @returns A Promise that resolves once every character has been posted.
     */
    function keyStrokesAsync(text: string): Promise<void>;

    /**
     * Press and release a system key, such as a media, volume or brightness key.
     *
     * A 5 ms pause is inserted between the key-down and key-up events. See
     * `makeSystemKeyEvent()` for details of how these keys behave.
     *
     * Be careful with `POWER` and `EJECT`, which can show a shutdown prompt or eject media.
     * @param key A system key name from `hs.eventtap.systemKeys` (e.g. "PLAY", "NEXT"), case-insensitive
     */
    function systemKeyStroke(key: string): void;

    /**
     * Post a left mouse button click at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     */
    function leftClick(x: number, y: number): void;

    /**
     * Post a right mouse button click at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     */
    function rightClick(x: number, y: number): void;

    /**
     * Post a left mouse button double-click at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     */
    function doubleLeftClick(x: number, y: number): void;

    /**
     * Post a middle mouse button click at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     */
    function middleClick(x: number, y: number): void;

    /**
     * Post a scroll wheel event at the given position.
     *
     * Coordinates are in **Hammerspoon screen coordinates** (top-left origin, y increases downward).
     * @param deltaX Horizontal scroll amount in lines (positive = right)
     * @param deltaY Vertical scroll amount in lines (positive = down)
     * @param x Horizontal position in Hammerspoon screen coordinates
     * @param y Vertical position in Hammerspoon screen coordinates
     */
    function scrollWheel(deltaX: number, deltaY: number, x: number, y: number): void;

    /**
     * Returns the currently held modifier keys
     * @returns An array of modifier key names such as ["cmd", "shift"]
     */
    function currentModifiers(): string[];

    /**
     * Returns the currently pressed mouse buttons
     * @returns A dictionary with keys "left", "right", "middle" mapping to booleans
     */
    function checkMouseButtons(): Record<string, boolean>;

    /**
     * Returns the current mouse cursor position in Hammerspoon screen coordinates
     * (top-left origin of primary display, y increases downward, matching hs.screen).
     * @returns A dictionary with "x" and "y" keys
     */
    function mouseLocation(): Record<string, number>;

    /**
     * Returns the system double-click interval in seconds
     * @returns The maximum time between clicks that counts as a double-click
     */
    function doubleClickInterval(): number;

    /**
     * Returns the system key repeat delay in seconds
     * @returns The delay before key repeat begins
     */
    function keyRepeatDelay(): number;

    /**
     * Returns the system key repeat interval in seconds
     * @returns The interval between repeated key events
     */
    function keyRepeatInterval(): number;

    /**
     * Returns whether Secure Input is currently turned on.
     *
     * While Secure Input is on, macOS hides keystrokes from other apps, so `hs.eventtap`
     * watchers and hotkeys see no key events. Apps turn it on for password fields, and some
     * apps (terminals, password managers) can leave it on by mistake.
     * @returns `true` if any process has Secure Input turned on, otherwise `false`
     */
    function isSecureInputEnabled(): boolean;

    /**
     * Returns the process ID of an app that has Secure Input turned on, to help track down
     * which app is blocking keystrokes.
     *
     * macOS doesn't document this value. When more than one process has Secure Input on, only
     * one of them is reported, and it isn't always the one that turned it on most recently, so
     * treat it as a starting point rather than a definitive answer.
     * @returns A process ID, or `null` if Secure Input is off or macOS doesn't say which process has it
     */
    function secureInputPID(): number | null;

    /**
     * Bind a keyboard shortcut using an event tap. Unlike `hs.hotkey.bind()`, this supports the
     * `fn` modifier and left/right modifier key distinction (e.g. `leftCmd`, `rightAlt`).
     * The hotkey is active immediately and consumes (suppresses) the key events.
     *
     * It's important to note that this a much heavier-weight tool than `hs.hotkey` - every single
     * key you press will be examined by Hammerspoon to see if it matches one of the EventTap hotkeys
     * (where `hs.hotkey` relies on macOS to efficiently deliver only matching keypresses). Please
     * consider this when choosing to use `hs.eventtap` for hotkeys.
     *
     * Requires Accessibility permission.
     * @remarks The hotkey stays bound until you disable it, even if you don't keep a reference to it.
     * @param mods An array of modifier key strings. Supports generic names (`cmd`, `shift`, `alt`, `ctrl`, `fn`) and side-specific names (`leftCmd`, `rightCmd`, `leftAlt`, `rightAlt`, `leftCtrl`, `rightCtrl`, `leftShift`, `rightShift`). macOS reports `fn` as held on every press of the arrow keys, F-keys, help, home, end, page up/down, forward delete and keypad clear, so on those keys a hotkey with `fn` also fires without it (one without `fn` still works).
     * @param key A key name or character (e.g., "a", "space", "f1"), resolved through the current keyboard layout (see `hs.eventtap.followsKeyboardLayout`), or a numeric virtual key code, which always means the same physical key
     * @param onPressed Called when the key combination is pressed, and again for each key repeat while the whole combination stays held, or null
     * @param onReleased Called when the key is released, or as soon as a key repeat shows the combination is no longer held (e.g. a modifier was let go first), or null. After that, the key's remaining repeats and its release pass through as normal.
     * @returns An `HSEventTapHotkey` object, or null if binding failed
     */
    function bindHotkey(mods: string[], key: string | number, onPressed: (() => void) | null, onReleased: (() => void) | null): HSEventTapHotkey | null;

    /**
     * Remove a previously bound hotkey and stop it from firing
     * @param hotkey The HSEventTapHotkey returned by `bindHotkey`
     */
    function removeHotkey(hotkey: HSEventTapHotkey): void;

    /**
     * A dictionary mapping event type names to their numeric values.
     *
     * Pass values from this dictionary to `addWatcher()` to specify which events to monitor.
     */
    const eventTypes: Record<string, number>;

    /**
     * A dictionary mapping modifier key names to their bitmask values for use with `rawFlags`.
     *
     * Includes generic names (`cmd`, `shift`, `alt`, `ctrl`) and side-specific names
     * (`leftCmd`, `rightCmd`, `leftShift`, `rightShift`, `leftAlt`, `rightAlt`,
     * `leftCtrl`, `rightCtrl`) for distinguishing physical keys.
     */
    const modifierFlags: Record<string, number>;

    /**
     * A dictionary mapping system key names to their numeric codes, for use with
     * `makeSystemKeyEvent()` and `systemKeyStroke()`.
     *
     * System keys are the media, volume, brightness and other special keys that macOS delivers as
     * `systemDefined` events rather than ordinary key events: `SOUND_UP`, `SOUND_DOWN`, `MUTE`,
     * `BRIGHTNESS_UP`, `BRIGHTNESS_DOWN`, `CONTRAST_UP`, `CONTRAST_DOWN`, `POWER`, `LAUNCH_PANEL`,
     * `VIDMIRROR`, `PLAY`, `EJECT`, `NEXT`, `PREVIOUS`, `FAST`, `REWIND`, `ILLUMINATION_UP`,
     * `ILLUMINATION_DOWN`, `ILLUMINATION_TOGGLE`, `CAPS_LOCK`, `HELP` and `NUM_LOCK`.
     */
    const systemKeys: Record<string, number>;

    /**
     * Return this from an event tap callback to suppress the event (prevent other apps from receiving it).
     */
    const consume: boolean;

    /**
     * Return this from an event tap callback to allow the event to pass through to other applications.
     */
    const emit: boolean;

    /**
     * Whether hotkeys from `bindHotkey()` that were bound with a key name move to a
     * different key when the keyboard layout changes, so that they stay on the key that types
     * that character. Default is true.
     *
     * For example, a hotkey bound to `"w"` matches the key US-ANSI calls `W` while a US layout is
     * active, and the key US-ANSI calls `,` after you switch to Dvorak, since that's where Dvorak
     * types `w`. Hotkeys bound with a numeric key code never move.
     *
     * When false, a hotkey stays on whichever key its name resolved to when it was bound.
     * Setting this back to true moves existing hotkeys to the current layout. This is separate
     * from `hs.hotkey.followsKeyboardLayout`, which controls `hs.hotkey` hotkeys.
     *
     * Avoid binding some hotkeys by key name and others by numeric key code with the same
     * modifiers if you switch layouts. If a hotkey moves onto a key code another hotkey already
     * matches, only the one that was enabled first fires.
     */
    let followsKeyboardLayout: boolean;

}

/**
 * An event tap watcher that intercepts input events from the system.
 *
 * Obtain instances via `hs.eventtap.addWatcher()` — do not instantiate directly.
 *
 * ## Monitoring keyboard events
 *
 * ```js
 * const tap = hs.eventtap.addWatcher([hs.eventtap.eventTypes.keyDown], (event) => {
 *     console.log("Key pressed: " + event.keyCode)
 * })
 * ```
 */
declare class HSEventTap {
    /**
     * Start receiving events. Requires Accessibility permission.
     * @remarks A started tap, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns This tap, for chaining
     */
    start(): HSEventTap;

    /**
     * Stop receiving events
     * @returns This tap, for chaining
     */
    stop(): HSEventTap;

    /**
     * Replace the callback function
     * @param callback A function called for each matching event. Return false to consume (suppress) the event; return anything else to pass it through.
     * @returns This tap, for chaining
     */
    setCallback(callback: (event: HSEventTapEvent) => boolean | undefined): HSEventTap;

    /**
     * Whether this tap is currently active
     * @returns True if the tap is running
     */
    isEnabled(): boolean;

    /**
     * Whether this tap has been registered with macOS
     * @returns True if the tap has been created
     */
    isCreated(): boolean;

    /**
     * A unique identifier for this tap
     */
    readonly identifier: string;

    /**
     * Whether this tap was created as listen-only (events are observed but never modified or suppressed)
     */
    readonly listenOnly: boolean;

}

/**
 * An input event captured or constructed by hs.eventtap.
 *
 * Objects of this type are passed to event tap callbacks and can also be created directly
 * via the factory methods on hs.eventtap. Properties can be inspected and modified before
 * the event is passed through or posted back to the system.
 */
declare class HSEventTapEvent {
    /**
     * Create an independent copy of this event
     * @returns A new HSEventTapEvent with the same properties, or null if the copy failed
     */
    duplicate(): HSEventTapEvent | null;

    /**
     * Post this event to the HID event stream, optionally targeting a specific application.
     *
     * When `app` is omitted or `null`, the event is posted to the global HID stream and
     * delivered by the OS as if a real input device generated it. When an application is
     * provided, the event is delivered directly to that process by PID.
     * @param app The application to target, or null/omit to post globally
     */
    post(app?: HSApplication | null): void;

    /**
     * The numeric code of the kind of event this is, matching a value in hs.eventtap.eventTypes
     */
    readonly code: number;

    /**
     * The name of the kind of event this is (e.g. "keyDown"), matching a key in hs.eventtap.eventTypes,
     * or null if the event's code isn't one listed there
     */
    readonly name: string | null;

    /**
     * The virtual key code for keyboard events (get/set)
     */
    keyCode: number;

    /**
     * The raw modifier flags bitmask (get/set). Use values from hs.eventtap.modifierFlags.
     */
    rawFlags: number;

    /**
     * An array of active modifier key names (e.g. ["cmd", "shift"]) (get/set).
     *
     * When a device-specific modifier is detected, both the generic and side-specific
     * names are included — e.g. pressing the left Command key yields ["cmd", "leftCmd"].
     *
     * Setting this replaces the event's modifiers with the named ones, accepting the same names
     * as `hs.eventtap.keyStroke()` ("cmd", "shift", "alt", "ctrl", "fn", "capslock", and the
     * side-specific forms such as "rightCmd"). Unknown names are ignored. This only changes the
     * event's flags: an application that tracks modifier key presses itself may also need to see
     * the modifier keys go down and up, which `hs.eventtap.keyStroke(mods, key, app)` does for you.
     */
    flags: string[];

    /**
     * The event's screen position as {x, y} in Hammerspoon screen coordinates
     * (top-left origin of primary display, y increases downward, matching hs.screen).
     */
    location: Record<string, number>;

    /**
     * The mouse button number for mouse events (0=left, 1=right, 2=middle)
     */
    buttonNumber: number;

    /**
     * The horizontal scroll delta for scroll wheel events
     */
    readonly scrollingDeltaX: number;

    /**
     * The vertical scroll delta for scroll wheel events
     */
    readonly scrollingDeltaY: number;

    /**
     * The Unicode characters produced by this keyboard event, or null for non-keyboard events
     */
    readonly characters: string | null;

    /**
     * For a system key event (media, volume, brightness and other special keys), an object
     * describing the key; for any other event, null.
     *
     * The object has `key` (a name from `hs.eventtap.systemKeys`, or "unknown"), `keyCode`
     * (the numeric system key code), `isDown` (true for key down, false for key up) and
     * `isRepeat` (true if the key is auto-repeating). Watch for these events with
     * `hs.eventtap.eventTypes.systemDefined`; other kinds of system-defined event, which don't
     * represent a key, also yield null.
     */
    readonly systemKey: {key: string, keyCode: number, isDown: boolean, isRepeat: boolean} | null;

    /**
     * The Unix process ID of the process that generated this event.
     *
     * Input from real hardware (keyboards, mice, trackpads) reports 0, while events posted by an
     * application (including events made with `hs.eventtap`) report that application's PID. This
     * lets a watcher tell physical input apart from synthetic input.
     */
    readonly sourcePID: number;

}

/**
 * A keyboard shortcut binding backed by an event tap. Supports fn modifier and left/right modifier
 * key distinction. Obtain instances via `hs.eventtap.bindHotkey()` — do not instantiate directly.
 */
declare class HSEventTapHotkey {
    /**
     * Enable the hotkey
     * @remarks An enabled hotkey, and its callbacks, stay alive until it's disabled, even if you don't keep a reference to it
     * @returns True if the hotkey was enabled, otherwise False
     */
    enable(): boolean;

    /**
     * Disable the hotkey
     */
    disable(): void;

    /**
     * Check if the hotkey is currently enabled
     * @returns True if the hotkey is enabled, otherwise False
     */
    isEnabled(): boolean;

    /**
     * The key this hotkey was bound with, as originally passed to bindHotkey()
     */
    readonly key: string | number;

    /**
     * The virtual key code this hotkey currently matches. For a hotkey bound by key name
     * this follows the keyboard layout (see `hs.eventtap.followsKeyboardLayout`).
     */
    readonly keyCode: number;

    /**
     * The callback function to be called when the hotkey is pressed, or null to remove it
     */
    onPressed: (() => void) | null;

    /**
     * The callback function to be called when the hotkey is released, or null to remove it
     */
    onReleased: (() => void) | null;

}

/**
 * Module for filesystem operations.
 *
 * `hs.fs` provides a comprehensive set of filesystem operations covering file
 * I/O, directory management, path manipulation, metadata access, symbolic
 * links, Finder tags, and macOS-specific features like file bookmarks and
 * Uniform Type Identifiers.
 *
 * It replaces both Hammerspoon v1's `hs.fs` module and the functionality that
 * was previously available through Lua's built-in `io` and `file` modules.
 *
 * ## Reading and writing files
 *
 * ```javascript
 * const contents = hs.fs.read("/etc/hosts");           // entire file
 * const chunk    = hs.fs.read("/etc/hosts", 100, 50);  // 50 bytes from offset 100
 *
 * hs.fs.eachLine("/etc/hosts", function(line) {
 *     console.log(line);
 *     // return false to stop early
 * });
 *
 * hs.fs.write("/tmp/hello.txt", "Hello, world!\n");
 * hs.fs.append("/tmp/hello.txt", "More content\n");
 * ```
 *
 * ## Working with open files
 *
 * For incremental, positioned, binary, or locked access, open the file to get an
 * `HSFile` object (the equivalent of a Lua `io` file handle):
 *
 * ```javascript
 * const f = hs.fs.open("~/notes.txt", "r+");
 * const firstLine = f.readLine();
 * f.seek(0, "end");
 * f.writeLine("appended");
 * f.close();
 *
 * // Or let hs.fs.withFile() close it for you:
 * const header = hs.fs.withFile("~/image.png", "r", f => f.readBytes(8));
 * ```
 *
 * ## Errors
 *
 * Functions that fail return `null` or `false` and set `hs.fs.lastError` to an object like
 * `{code: "ENOENT", message: "No such file or directory"}`. Most failures are also logged to the
 * Console; failures that are often expected (such as `hs.fs.open()` on a missing file) are not.
 *
 * ## Directory operations
 *
 * ```javascript
 * hs.fs.mkdir("~/Projects/new-thing");
 *
 * const files = hs.fs.list("~/Documents");
 * const all   = hs.fs.listRecursive("~/Documents");
 * ```
 *
 * ## Path utilities
 *
 * ```javascript
 * const abs  = hs.fs.pathToAbsolute("~/Library");
 * const tmp  = hs.fs.tempDirectory();
 * const home = hs.fs.homeDirectory();
 * ```
 *
 * ## Metadata
 *
 * ```javascript
 * const info = hs.fs.attributes("/etc/hosts");
 * // { size: 1234, type: "file", permissions: 420,
 * //   ownerID: 0, groupID: 0,
 * //   creationDate: 1700000000.0, modificationDate: 1700001000.0 }
 * ```
 */
declare namespace hs.fs {
    /**
     * Open a file, returning an `HSFile` object for reading and/or writing it.
     *
     * Modes follow C's `fopen()` (and Lua's `io.open()`):
     *
     * | Mode | Read | Write | Creates | Truncates | Notes |
     * |------|------|-------|---------|-----------|-------|
     * | `"r"`  | ✓ | | | | The default |
     * | `"r+"` | ✓ | ✓ | | | |
     * | `"w"`  | | ✓ | ✓ | ✓ | |
     * | `"w+"` | ✓ | ✓ | ✓ | ✓ | |
     * | `"a"`  | | ✓ | ✓ | | Every write goes to the end of the file |
     * | `"a+"` | ✓ | ✓ | ✓ | | Reads start at the beginning; every write goes to the end |
     *
     * Add `x` to a `w` mode (`"wx"`, `"w+x"`) to fail if the file already exists. A `b` is accepted and
     * ignored, since all files can be read as text or bytes.
     *
     * Directories cannot be opened. A file that can't be opened (for example because it doesn't exist) is
     * not logged to the Console, since that is often an expected outcome; check `hs.fs.lastError` instead.
     * Invalid arguments, such as an unknown mode, are logged.
     *
     * Close the file with `close()` when you are finished with it; any files still open are closed
     * automatically when your configuration is reloaded.
     * @param path Path to the file. `~` is expanded.
     * @param mode The open mode. Defaults to `"r"`.
     * @param permissions POSIX permission bits applied if the file is created, e.g. `0o600` (`0` creates a file with no permissions). Defaults to `0o644` when omitted; any other non-integer value, including `NaN`, fails with `EINVAL`. The process umask is applied in either case.
     * @returns An `HSFile`, or `null` on failure (see `hs.fs.lastError`).
     */
    function open(path: string, mode?: string, permissions?: number): HSFile | null;

    /**
     * Create and open a new, uniquely named temporary file.
     *
     * The file is created in `hs.fs.tempDirectory()` with permissions `0o600` and opened in `"w+"` mode, so its
     * `path` always starts with `hs.fs.tempDirectory()`.
     * It is not deleted automatically; call `remove()` on it when you no longer need it on disk.
     * @param prefix A prefix for the file name. Must not contain `/`. Defaults to `"hs"`.
     * @returns An `HSFile`, or `null` on failure (see `hs.fs.lastError`).
     */
    function tempFile(prefix?: string): HSFile | null;

    /**
     * Open a file, pass it to a function, and close it again afterwards.
     *
     * The file is closed when the function returns, even if it throws (in which case the exception
     * propagates to you). The function must do all its work synchronously: an `async` function would
     * find the file already closed after its first `await`.
     *
     * The mode may be omitted, in which case the file is opened for reading (`"r"`):
     * `hs.fs.withFile(path, f => ...)`.
     * @param path Path to the file. `~` is expanded.
     * @param mode The open mode, as for `hs.fs.open()`. Defaults to `"r"`; if you omit it, pass the callback in its place.
     * @param callback Called with the open file. Required unless it was passed in place of `mode`.
     * @returns Whatever `callback` returns, or `null` if the file could not be opened or no callback was given (see `hs.fs.lastError`).
     */
    function withFile(path: string, mode?: string | ((file: HSFile) => any), callback?: (file: HSFile) => any): any;

    /**
     * Read part or all of a file as a UTF-8 string.
     * @param path Path to the file. `~` is expanded.
     * @param offset Byte offset to start reading from. Pass `0` (or omit) to read from the beginning.
     * @param length Maximum number of bytes to read. Pass `0` (or omit) to read to the end of the file.
     * @returns The file contents as a UTF-8 string, or `null` if the file cannot be read.
     */
    function read(path: string, offset?: number, length?: number): string | null;

    /**
     * Call a function for each line of a file.
     *
     * This behaves exactly like opening the file and calling `HSFile.eachLine()`: line endings (`\n` or
     * `\r\n`) are stripped; the callback may return `false` (and only `false`) to stop early; if the
     * callback throws, iteration stops and the exception propagates to you; and invalid UTF-8 stops
     * iteration with `hs.fs.lastError.code === "EILSEQ"`.
     * @param path Path to the file. `~` is expanded.
     * @param callback Called once per line. Return `false` to stop.
     * @returns `true` if iteration completed or was stopped by the callback returning `false`; `false` if the file could not be opened or read (see `hs.fs.lastError`), or if the callback threw.
     */
    function eachLine(path: string, callback: (line: string) => boolean | void): boolean;

    /**
     * Write a UTF-8 string to a file, creating it or overwriting any existing content.
     *
     * Intermediate directories are not created automatically; use `mkdir` first if needed.
     * @param path Path to the file. `~` is expanded.
     * @param content String to write.
     * @param inPlace Whether to write the file in-place or atomically. Defaults to atomically (false).
     * @returns `true` on success, `false` on failure.
     */
    function write(path: string, content: string, inPlace?: boolean): boolean;

    /**
     * Append a UTF-8 string to a file, creating it if it does not exist.
     * @param path Path to the file. `~` is expanded.
     * @param content String to append.
     * @returns `true` on success, `false` on failure.
     */
    function append(path: string, content: string): boolean;

    /**
     * Determine if a filesystem object exists at the given path
     * Unlike `isFile` and `isDirectory`, this follows symlinks.
     * @param path Path to check. `~` is expanded.
     * @returns `true` if any filesystem entry (file, directory, symlink, etc.) exists at the path.
     */
    function exists(path: string): boolean;

    /**
     * Determine if a file exists at the given path
     * This does **not** follow symlinks; a symlink pointing at a file returns `false`.
     * @param path Path to check. `~` is expanded.
     * @returns `true` if a regular file (not a directory or symlink) exists at the path.
     */
    function isFile(path: string): boolean;

    /**
     * Determine if a directory exists at the given path
     * This does **not** follow symlinks; a symlink pointing at a directory returns `false`.
     * @param path Path to check. `~` is expanded.
     * @returns `true` if a directory exists at the path.
     */
    function isDirectory(path: string): boolean;

    /**
     * Determine if a symlink exists at the given path
     * @param path Path to check. `~` is expanded.
     * @returns `true` if the path is a symbolic link.
     */
    function isSymlink(path: string): boolean;

    /**
     * Determine if a given filesystem path is readable
     * @param path Path to check. `~` is expanded.
     * @returns `true` if the current process can read the file or directory at the path.
     */
    function isReadable(path: string): boolean;

    /**
     * Determine if a given filesystem path is writable
     * @param path Path to check. `~` is expanded.
     * @returns `true` if the current process can write to the file or directory at the path.
     */
    function isWritable(path: string): boolean;

    /**
     * Copy a file or directory to a new location.
     *
     * The destination must not already exist. If `source` is a directory, its
     * entire contents are copied recursively.
     * @param source Path to the existing file or directory. `~` is expanded.
     * @param destination Path for the copy. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function copy(source: string, destination: string): boolean;

    /**
     * Move (rename) a file or directory.
     *
     * The destination must not already exist.
     * @param source Path to the existing file or directory. `~` is expanded.
     * @param destination New path. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function move(source: string, destination: string): boolean;

    /**
     * Delete a file or directory at the given path.
     *
     * Directories are removed recursively. To remove only an empty directory,
     * use `rmdir` instead.
     * @param path Path to delete. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function deletePath(path: string): boolean;

    /**
     * List the immediate contents of a directory.
     *
     * Returns bare filenames (not full paths), sorted alphabetically.
     * The `.` and `..` entries are never included.
     * @param path Path to the directory. `~` is expanded.
     * @returns Sorted array of filenames, or `null` if the path cannot be read.
     */
    function list(path: string): string[] | null;

    /**
     * Recursively list all entries under a directory.
     *
     * Returns paths relative to `path`, sorted alphabetically.
     * @param path Path to the root directory. `~` is expanded.
     * @returns Sorted array of relative paths, or `null` if the path cannot be read.
     */
    function listRecursive(path: string): string[] | null;

    /**
     * Create a directory, including all necessary intermediate directories.
     *
     * Succeeds silently if the directory already exists.
     * @param path Path of the directory to create. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function mkdir(path: string): boolean;

    /**
     * Remove an empty directory.
     *
     * Fails if the directory is not empty. Use `deletePath` to remove a non-empty
     * directory recursively.
     * @param path Path of the directory to remove. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function rmdir(path: string): boolean;

    /**
     * Returns the current working directory of the process.
     * @returns Current directory path, or `null` on error.
     */
    function currentDir(): string | null;

    /**
     * Change the current working directory of the process.
     * @param path New working directory path. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    function chdir(path: string): boolean;

    /**
     * Resolve a path to its absolute, canonical form.
     *
     * Expands `~`, resolves `.` and `..`, and follows all symbolic links.
     * Returns `null` if any component of the path does not exist.
     * @param path Path to resolve.
     * @returns Absolute canonical path, or `null` if it cannot be resolved.
     */
    function pathToAbsolute(path: string): string | null;

    /**
     * Return the localised display name for a file or directory as shown by Finder.
     *
     * For example, `/Library` appears as `"Library"` in Finder even though its
     * on-disk name is the same.
     * @param path Path to the file or directory. `~` is expanded.
     * @returns Display name string, or `null` if the path does not exist.
     */
    function displayName(path: string): string | null;

    /**
     * Returns the temporary directory for the current user.
     *
     * The path is fully resolved (e.g. `/private/var/folders/...` rather than the `/var/folders/...`
     * symlink), so it matches the `path` of files created by `hs.fs.tempFile()`.
     * @returns Absolute temporary directory path, with symlinks resolved (always ends with `/`).
     */
    function tempDirectory(): string;

    /**
     * Returns the home directory for the current user.
     * @returns Home directory path string.
     */
    function homeDirectory(): string;

    /**
     * Returns a `file://` URL string for the given path.
     * @param path Filesystem path. `~` is expanded.
     * @returns URL string
     */
    function urlFromPath(path: string): string;

    /**
     * Get metadata attributes for a file or directory.
     *
     * Does not follow symbolic links. Use `isSymlink` to detect links before calling this if needed.
     * @param path Path to inspect. `~` is expanded.
     * @returns The path's attributes, or `null` if the path cannot be accessed.
     */
    function attributes(path: string): HSFileAttributes | null;

    /**
     * Set the access and modification times of a file, creating it if it does not exist
     * (equivalent to the POSIX `touch` command).
     *
     * The argument order matches Hammerspoon v1 (LuaFileSystem) and Node's `fs.utimes`: access time first.
     * @param path Path to the file. `~` is expanded.
     * @param accessDate Seconds since the Unix epoch (fractions allowed). Defaults to now.
     * @param modificationDate Seconds since the Unix epoch (fractions allowed). Defaults to `accessDate`.
     * @returns `true` on success, `false` on failure (including `EINVAL` for a `NaN`, infinite, or out-of-range timestamp).
     */
    function touch(path: string, accessDate?: number, modificationDate?: number): boolean;

    /**
     * Set the POSIX permission bits of a file or directory.
     *
     * Follows symbolic links.
     * @param path Path to the file or directory. `~` is expanded.
     * @param permissions The permission bits, as an integer between `0` and `0o7777`, e.g. `0o644`. Use an octal literal: decimal `755` is a different (and unusual) mode.
     * @returns `true` on success, `false` on failure (including `EINVAL` if `permissions` is missing or out of range).
     */
    function setPermissions(path: string, permissions: number): boolean;

    /**
     * Create a hard link at `destination` pointing at `source`.
     *
     * Both paths must be on the same filesystem volume.
     * @param source Path of the existing file.
     * @param destination Path for the new hard link.
     * @returns `true` on success, `false` on failure.
     */
    function link(source: string, destination: string): boolean;

    /**
     * Create a symbolic link at `destination` pointing at `source`.
     *
     * Unlike hard links, symlinks may cross filesystem boundaries and may
     * point to paths that do not yet exist.
     * @param source The path the symlink will point to.
     * @param destination The path where the symlink will be created.
     * @returns `true` on success, `false` on failure.
     */
    function symlink(source: string, destination: string): boolean;

    /**
     * Read the target of a symbolic link without resolving it.
     * @param path Path to the symbolic link.
     * @returns The raw path the link points to, or `null` if the path is not a symlink.
     */
    function readlink(path: string): string | null;

    /**
     * Get the Finder tags assigned to a file or directory.
     * @param path Path to the file or directory. `~` is expanded.
     * @returns Array of tag name strings, or `null` if no tags are set.
     */
    function tags(path: string): string[] | null;

    /**
     * Replace all Finder tags on a file or directory.
     * This function is only available on macOS Tahoe (26) or later.
     * @param path Path to the file or directory. `~` is expanded.
     * @param newTags Array of tag name strings.
     * @returns `true` on success, `false` on failure.
     */
    function setTags(path: string, newTags: string[]): boolean;

    /**
     * Add Finder tags to a file or directory (union with existing tags).
     * This function is only available on macOS Tahoe (26) or later.
     * @param path Path to the file or directory. `~` is expanded.
     * @param newTags Array of tag name strings to add.
     * @returns `true` on success, `false` on failure.
     */
    function addTags(path: string, newTags: string[]): boolean;

    /**
     * Remove specific Finder tags from a file or directory.
     * This function is only available on macOS Tahoe (26) or later.
     *
     * Tags not currently present are silently ignored.
     * @param path Path to the file or directory. `~` is expanded.
     * @param tagsToRemove Array of tag name strings to remove.
     * @returns `true` on success, `false` on failure.
     */
    function removeTags(path: string, tagsToRemove: string[]): boolean;

    /**
     * Return the Uniform Type Identifier for the file at the given path.
     * @param path Path to the file.
     * @returns UTI string, or `null` on failure.
     */
    function fileUTI(path: string): string | null;

    /**
     * Encode a file path as a persistent bookmark that survives file moves and renames.
     *
     * The returned string is base64-encoded bookmark data that can be stored and
     * later resolved with `pathFromBookmark`.
     * @param path Path to the file or directory. `~` is expanded.
     * @returns Base64-encoded bookmark string, or `null` on failure.
     */
    function pathToBookmark(path: string): string | null;

    /**
     * Resolve a base64-encoded bookmark back to a file path.
     * @param data Base64-encoded bookmark string produced by `pathToBookmark`.
     * @returns The current file path, or `null` if the bookmark cannot be resolved.
     */
    function pathFromBookmark(data: string): string | null;

    /**
     * Return information about all currently mounted filesystem volumes.
     * @param showHidden Pass `true` to include hidden volumes. Defaults to `false`.
     * @returns The volumes, keyed by mount path, or `null` on failure.
     */
    function volumes(showHidden?: boolean): Record<string, HSVolumeInfo> | null;

    /**
     * Unmount and eject the volume at the given path.
     * @param path The mount path of the volume to eject. `~` is expanded.
     * @returns `true` if the volume was ejected successfully, `false` otherwise.
     */
    function ejectVolume(path: string): boolean;

    /**
     * Create a new volume event watcher.
     *
     * Call `setCallback()` and `start()` on the returned object to begin receiving
     * volume mount/unmount/rename events.
     * @returns An `HSVolumeWatcher` object.
     */
    function addVolumeWatcher(): HSVolumeWatcher;

    /**
     * Stop and destroy a volume watcher previously created with `addVolumeWatcher`.
     * @param watcher The watcher to remove.
     */
    function removeVolumeWatcher(watcher: HSVolumeWatcher): void;

    /**
     * Create a watcher for filesystem events at a given path.
     *
     * Events are batched and delivered with a latency of approximately one second.
     * Call `setCallback()` and `start()` on the returned object to begin receiving events.
     * @param path The path to watch. `~` is expanded.
     * @returns An `HSPathWatcher` object.
     */
    function createPathWatcher(path: string): HSPathWatcher;

    /**
     * Get the value of an extended attribute for a file or directory.
     *
     * Attribute values are returned as ISO Latin-1 encoded strings so that arbitrary byte
     * sequences are represented without loss. ASCII text attribute values appear readable as-is.
     * @param path Path to the file or directory. `~` is expanded.
     * @param attribute Name of the extended attribute.
     * @param options Array of option strings: `"noFollow"` (do not follow symlinks), `"hfsCompression"`, `"createOnly"`, `"replaceOnly"`, `"noSecurity"`, `"noDefault"`. Pass an empty array or omit to use no options.
     * @param position Byte offset within the attribute data. Defaults to `0`. Non-zero values are only valid for `"com.apple.ResourceFork"`.
     * @returns The attribute value as a string, `""` if the attribute exists but contains no data, or `null` if the attribute does not exist or an error occurs.
     */
    function xattrGet(path: string, attribute: string, options?: string[], position?: number): string | null;

    /**
     * List all extended attributes defined for a file or directory.
     * @param path Path to the file or directory. `~` is expanded.
     * @param options Array of option strings. Pass an empty array or omit to use no options.
     * @returns Array of attribute name strings (may be empty), or `null` on error.
     */
    function xattrList(path: string, options?: string[]): string[] | null;

    /**
     * Set the value of an extended attribute for a file or directory.
     *
     * The value is written as ISO Latin-1 bytes, providing a lossless round-trip with
     * `xattrGet`. Plain ASCII strings work directly without any encoding.
     * @param path Path to the file or directory. `~` is expanded.
     * @param attribute Name of the extended attribute.
     * @param value The value to write.
     * @param options Array of option strings: `"noFollow"`, `"hfsCompression"`, `"createOnly"`, `"replaceOnly"`, `"noSecurity"`, `"noDefault"`. Pass an empty array or omit to use no options.
     * @param position Byte offset within the attribute data. Defaults to `0`. Non-zero values are only valid for `"com.apple.ResourceFork"`.
     * @returns `true` on success, `false` on failure.
     */
    function xattrSet(path: string, attribute: string, value: string, options?: string[], position?: number): boolean;

    /**
     * Remove an extended attribute from a file or directory.
     * @param path Path to the file or directory. `~` is expanded.
     * @param attribute Name of the extended attribute to remove.
     * @param options Array of option strings: `"noFollow"`, `"hfsCompression"`. Pass an empty array or omit to use no options.
     * @returns `true` on success, `false` on failure (including if the attribute does not exist).
     */
    function xattrRemove(path: string, attribute: string, options?: string[]): boolean;

    /**
     * The error from the most recent failed `hs.fs` function, or `null` if none has failed.
     *
     * The object has a `code` (a POSIX error name such as `"ENOENT"`, `"EEXIST"`, or `"EACCES"`, or
     * `"EINVAL"` for invalid arguments) and a human-readable `message`. Like C's `errno`, it is not
     * cleared by successful calls, so only consult it after a function has reported failure.
     * Errors from methods on an open file are recorded on that file's own `lastError` instead.
     */
    const lastError: {code: string, message: string} | null;

}

/**
 * An open file, created by `hs.fs.open()` or `hs.fs.tempFile()`.
 *
 * `HSFile` is the equivalent of a Lua `io` file handle in Hammerspoon v1. It supports
 * reading and writing text (UTF-8) or binary data (`Uint8Array`), seeking, truncating,
 * advisory locking, and operating on the underlying path (rename, duplicate, remove).
 *
 * All reads and writes go straight to the file descriptor with no user-space buffering,
 * so `position` is always exact and data written is immediately visible to other
 * processes. Use `flush()` if you also need it forced to stable storage.
 *
 * Operations that fail return `null` or `false` and set `lastError` to an object of the
 * form `{code: "ENOENT", message: "No such file or directory"}`. `lastError` is not cleared
 * by successful calls, so only consult it after a call has reported failure.
 *
 * Always `close()` files when you are finished with them, or use `hs.fs.withFile()`, which
 * closes the file for you. Any files still open are closed when your configuration is reloaded.
 */
declare class HSFile {
    /**
     * Read UTF-8 text from the current position.
     *
     * When `byteCount` is given, at most that many bytes are read. If that would split a multi-byte
     * UTF-8 character, reading stops before the character so it is returned whole by the next read.
     *
     * If the data is not valid UTF-8, `null` is returned, the position is left unchanged, and
     * `lastError.code` is `"EILSEQ"`. Use `readBytes()` for binary data.
     *
     * Like Lua's `f:read("a")`, reading to the end of the file never signals end of file: at the end it
     * returns `""`. Only a read with a `byteCount` returns `null` at end of file, so loop on `read(n)`.
     * @param byteCount Maximum number of bytes to read. Omit (or pass `0`) to read to the end of the file.
     * @returns The text read; `""` when reading to the end of the file from its end; `null` for a `byteCount` read at end of file, or on error.
     */
    read(byteCount?: number): string | null;

    /**
     * Read the next line of UTF-8 text.
     *
     * Both `\n` and `\r\n` line endings are recognised. A final line with no trailing newline is still returned.
     * @param keepNewline Pass `true` to keep the line ending in the returned string. Defaults to `false`.
     * @returns The line, or `null` at end of file or on error.
     */
    readLine(keepNewline?: boolean): string | null;

    /**
     * Call a function for each remaining line of the file.
     *
     * Line endings are stripped. The callback may return `false` to stop early, leaving the position
     * immediately after the last line delivered. If the callback throws, iteration stops and the
     * exception propagates to the caller.
     *
     * The callback may use this file: if it moves the position or changes the file's contents, iteration
     * continues from the current position with the file as it now is. If it closes the file, iteration
     * stops and `eachLine` returns `false` with `lastError.code === "EBADF"`.
     * @param callback Called once per line. Return `false` to stop.
     * @returns `true` if iteration completed or was stopped by the callback returning `false`; `false` on error, if the callback threw, or if the file was closed during iteration.
     */
    eachLine(callback: (line: string) => boolean | void): boolean;

    /**
     * Read all remaining lines of the file into an array.
     *
     * Line endings are stripped. On error the position is left unchanged.
     * @returns An array of lines (empty at end of file), or `null` on error.
     */
    readLines(): string[] | null;

    /**
     * Read raw bytes from the current position.
     *
     * As with `read()`, reading to the end of the file returns an empty `Uint8Array` at the end, while a
     * read with a `byteCount` returns `null` at end of file.
     * @param byteCount Maximum number of bytes to read. Omit (or pass `0`) to read to the end of the file.
     * @returns The bytes read; empty when reading to the end of the file from its end; `null` for a `byteCount` read at end of file, or on error.
     */
    readBytes(byteCount?: number): Uint8Array | null;

    /**
     * Write a string to the file as UTF-8 at the current position (or at the end, for files opened in `"a"`/`"a+"` mode).
     * @param text The text to write.
     * @returns `true` on success, `false` on failure.
     */
    write(text: string): boolean;

    /**
     * Write a string followed by a newline (`\n`).
     * @param text The text to write.
     * @returns `true` on success, `false` on failure.
     */
    writeLine(text: string): boolean;

    /**
     * Write raw bytes to the file.
     * @param bytes The bytes to write. Any typed array is accepted; its underlying bytes are written as-is.
     * @returns `true` on success, `false` on failure (including if `bytes` is not a typed array or `ArrayBuffer`).
     */
    writeBytes(bytes: Uint8Array | ArrayBuffer): boolean;

    /**
     * Force any written data out to stable storage (`fsync`).
     *
     * Writes are not buffered by `HSFile`, so other processes see them immediately; `flush()` additionally
     * guarantees they survive a crash or power loss.
     * @returns `true` on success, `false` on failure.
     */
    flush(): boolean;

    /**
     * Truncate (or extend with zero bytes) the file to the given length. The position is not changed.
     * @param length The new length in bytes. Omit (or pass `0`) to empty the file.
     * @returns `true` on success, `false` on failure.
     */
    truncate(length?: number): boolean;

    /**
     * Move the current position.
     *
     * Unlike Lua's `f:seek()`, the offset is required: to find the current position or the size of the
     * file without moving, use the `position` and `size` properties.
     * @param offset The byte offset (an integer), relative to `whence`. May be negative for `"cur"` and `"end"`.
     * @param whence `"set"` (from the start of the file), `"cur"` (from the current position), or `"end"` (from the end of the file). Defaults to `"set"`.
     * @returns The new position, or `null` on failure (including `EINVAL` if `offset` is missing or not an integer).
     */
    seek(offset: number, whence?: "set" | "cur" | "end"): number | null;

    /**
     * Move the current position back to the start of the file.
     * @returns `true` on success, `false` on failure.
     */
    rewind(): boolean;

    /**
     * Rename (move) the file on disk. The file stays open and `path` is updated.
     *
     * Both paths must be on the same volume. By default this fails if `newPath` already exists.
     * While the file is open, this fails with `"ESTALE"` if `path` no longer refers to it (for example
     * because another process moved it and put something else in its place), rather than acting on
     * the wrong file. Once the file is closed, it acts on whatever is at `path`.
     * @param newPath The new path. `~` is expanded.
     * @param overwrite Pass `true` to atomically replace any existing file at `newPath`. Defaults to `false`.
     * @returns `true` on success, `false` on failure.
     */
    rename(newPath: string, overwrite?: boolean): boolean;

    /**
     * Copy the file on disk to a new path, including its metadata. The original stays open.
     *
     * Fails if `destination` already exists, if the file has been removed, or (while the file is open)
     * with `"ESTALE"` if `path` no longer refers to it.
     * @param destination The path for the copy. `~` is expanded.
     * @returns `true` on success, `false` on failure.
     */
    duplicate(destination: string): boolean;

    /**
     * Remove the file from disk.
     *
     * The file stays open: you can keep reading and writing it until `close()`, after which its storage is freed.
     * While the file is open, this fails with `"ESTALE"` if `path` no longer refers to it, so a file that
     * has since replaced it is never removed by mistake.
     * @returns `true` on success, `false` on failure.
     */
    remove(): boolean;

    /**
     * Get metadata for the open file.
     *
     * Returns the same object as `hs.fs.attributes()`, but reads it from the open file itself, so it
     * remains accurate after the file has been renamed or removed.
     * @returns The file's attributes, or `null` on failure.
     */
    attributes(): HSFileAttributes | null;

    /**
     * Set the POSIX permission bits of the file.
     * @param permissions The permission bits, as an integer between `0` and `0o7777`, e.g. `0o600`. Use an octal literal: decimal `600` is a different (and unusual) mode.
     * @returns `true` on success, `false` on failure (including `EINVAL` if `permissions` is missing or out of range).
     */
    setPermissions(permissions: number): boolean;

    /**
     * Set the access and modification times of the file.
     *
     * The argument order matches `hs.fs.touch()` and Hammerspoon v1: access time first.
     * @param accessDate Seconds since the Unix epoch (fractions allowed). Defaults to now.
     * @param modificationDate Seconds since the Unix epoch (fractions allowed). Defaults to `accessDate`.
     * @returns `true` on success, `false` on failure (including `EINVAL` for a `NaN`, infinite, or out-of-range timestamp).
     */
    touch(accessDate?: number, modificationDate?: number): boolean;

    /**
     * Take an advisory lock on the file (`flock`).
     *
     * Advisory locks only affect other processes that also use locking; they do not prevent reads or writes.
     * Locks are released by `unlock()` or when the file is closed.
     * @param shared Pass `true` for a shared (read) lock, which several processes may hold at once. Defaults to `false` (an exclusive lock).
     * @param wait Pass `true` to wait until the lock is available. **This blocks Hammerspoon until the lock is acquired.** Defaults to `false`, which fails immediately with `lastError.code === "EAGAIN"` if the lock is held elsewhere.
     * @returns `true` if the lock was acquired, `false` otherwise.
     */
    lock(shared?: boolean, wait?: boolean): boolean;

    /**
     * Release a lock taken with `lock()`.
     * @returns `true` on success, `false` on failure.
     */
    unlock(): boolean;

    /**
     * Close the file. Calling `close()` on a file that is already closed does nothing.
     * @returns `true` on success (or if the file was already closed), `false` on failure.
     */
    close(): boolean;

    /**
     * The absolute path of the file, with symbolic links resolved. Updated by `rename()`.
     */
    readonly path: string;

    /**
     * The mode the file was opened with (e.g. `"r"`, `"w+"`).
     */
    readonly mode: string;

    /**
     * Whether the file is still open.
     */
    readonly isOpen: boolean;

    /**
     * The current byte offset within the file. `0` if the file is closed.
     */
    readonly position: number;

    /**
     * The current size of the file in bytes. `0` if the file is closed.
     */
    readonly size: number;

    /**
     * Whether the current position is at (or beyond) the end of the file.
     */
    readonly atEnd: boolean;

    /**
     * The error from the most recent failed operation on this file, or `null` if no operation has failed.
     *
     * The object has a `code` (a POSIX error name such as `"ENOENT"`, `"EACCES"`, `"EAGAIN"`, or `"EILSEQ"`
     * for invalid UTF-8) and a human-readable `message`. It is not cleared by successful operations.
     */
    readonly lastError: {code: string, message: string} | null;

}

/**
 * Watches a filesystem path for changes and invokes a callback when they occur.
 *
 * Created via `hs.fs.createPathWatcher(path)`. Set a callback with `setCallback()`,
 * then call `start()` to begin receiving events.
 *
 * The callback receives `(paths, flags)`:
 * - `paths`: array of changed file/directory paths
 * - `flags`: parallel array of string arrays, one per path, describing what changed
 *
 * Possible flag values in each per-path array:
 *
 * | Flag | Meaning |
 * |------|---------|
 * | `"itemCreated"` | Item was created |
 * | `"itemRemoved"` | Item was removed |
 * | `"itemRenamed"` | Item was renamed or moved |
 * | `"itemModified"` | File data was modified |
 * | `"itemInodeMetaMod"` | Inode metadata changed (permissions, timestamps, etc.) |
 * | `"itemFinderInfoMod"` | Finder info changed |
 * | `"itemChangeOwner"` | Ownership or group changed |
 * | `"itemXattrMod"` | Extended attributes changed |
 * | `"itemIsFile"` | The item is a file |
 * | `"itemIsDir"` | The item is a directory |
 * | `"itemIsSymlink"` | The item is a symbolic link |
 * | `"itemIsHardlink"` | The item is a hard link |
 * | `"itemIsLastHardlink"` | This is the last hard link to the inode |
 * | `"itemCloned"` | Item was cloned |
 * | `"ownEvent"` | Event was generated by this process |
 * | `"mustScanSubDirs"` | Subtree must be rescanned (events may have been dropped) |
 * | `"userDropped"` | Events were dropped at the user-space level |
 * | `"kernelDropped"` | Events were dropped at the kernel level |
 * | `"rootChanged"` | The watched root path itself changed |
 * | `"mount"` | A volume was mounted under the watched path |
 * | `"unmount"` | A volume was unmounted from under the watched path |
 *
 * `"ownEvent"` marks changes made by the Hammerspoon 2 process itself (e.g. via `hs.fs` or
 * `hs.spoons.install()`), so a watcher can tell them apart from changes made by other apps.
 * Changes made by child processes (such as a command run with `hs.task`) are not marked,
 * because they come from a different process. FSEvents also combines changes to the same
 * path that happen within about a second of each other, so if Hammerspoon and another
 * process both change a path at around the same time, the combined event may or may not
 * include `"ownEvent"`. Treat it as a hint, not as proof of who changed a file.
 */
declare class HSPathWatcher {
    /**
     * Starts monitoring the watched path for filesystem changes.
     * @remarks A started watcher, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns self, for chaining
     */
    start(): HSPathWatcher;

    /**
     * Stops monitoring the watched path.
     * @returns self, for chaining
     */
    stop(): HSPathWatcher;

    /**
     * Sets the callback invoked when filesystem changes are detected.
     * @param fn Called with an array of changed paths and a parallel array of per-path flag string arrays.
     * @returns self, for chaining
     */
    setCallback(fn: (paths: string[], flags: string[][]) => void): HSPathWatcher;

    /**
     * Stops the watcher and releases all resources. Called automatically during shutdown.
     */
    destroy(): void;

    /**
     * The unique identifier assigned to this watcher.
     */
    readonly identifier: string;

}

/**
 * A volume event watcher that monitors filesystem mount/unmount/rename events.
 *
 * Create via `hs.fs.addVolumeWatcher()`. Set a callback with `setCallback()`, then
 * call `start()` to begin receiving events.
 *
 * The callback receives `(event, info)`:
 *
 * | Event | Info keys |
 * |-------|-----------|
 * | `"didMount"` | `path: string` |
 * | `"didUnmount"` | `path: string` |
 * | `"willUnmount"` | `path: string` |
 * | `"didRename"` | `path: string`, `name: string`, `oldPath?: string`, `oldName?: string` |
 */
declare class HSVolumeWatcher {
    /**
     * Starts monitoring volume events.
     * @remarks A started watcher, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns self, for chaining
     */
    start(): HSVolumeWatcher;

    /**
     * Stops monitoring volume events.
     * @returns self, for chaining
     */
    stop(): HSVolumeWatcher;

    /**
     * Sets the callback function invoked when volume events occur.
     * @param fn Called with the event name and an info object; see the type documentation for which info keys each event has.
     * @returns self, for chaining
     */
    setCallback(fn: (event: "didMount" | "didUnmount" | "willUnmount" | "didRename", info: {path: string, name?: string, oldPath?: string, oldName?: string}) => void): HSVolumeWatcher;

    /**
     * Stops the watcher and releases all resources. Called automatically during shutdown.
     */
    destroy(): void;

    /**
     * The unique identifier assigned to this watcher.
     */
    readonly identifier: string;

}

/**
 * The metadata of a file or directory, from `hs.fs.attributes()` and `HSFile.attributes()`
 */
interface HSFileAttributes {
    /** Size in bytes */
    size: number;
    /** What kind of file it is */
    type: "file" | "directory" | "symlink" | "socket" | "characterSpecial" | "blockSpecial" | "unknown";
    /** POSIX permission bits as an integer (e.g. `0o644` = `420`) */
    permissions: number;
    /** Owner UID */
    ownerID: number;
    /** Owner GID */
    groupID: number;
    /** Inode number */
    inode: number;
    /** Creation date as seconds since the Unix epoch */
    creationDate: number;
    /** Last modification date as seconds since the Unix epoch */
    modificationDate: number;
}

/**
 * A mounted volume, from `hs.fs.volumes()`. Each field is present only if the volume reports it
 */
interface HSVolumeInfo {
    /** Localised display name of the volume */
    name?: string;
    /** `true` if the volume is locally connected */
    isLocal?: boolean;
    /** `true` if the volume resides on internal storage */
    isInternal?: boolean;
    /** `true` if the volume can be ejected */
    isEjectable?: boolean;
    /** `true` if the volume resides on removable media */
    isRemovable?: boolean;
    /** `true` if the volume can be browsed by the user */
    isBrowsable?: boolean;
    /** `true` if the volume is mounted read-only */
    isReadOnly?: boolean;
    /** `true` if this is the root filesystem (`/`) */
    isRootFileSystem?: boolean;
    /** Total size in bytes */
    totalCapacity?: number;
    /** Available space in bytes */
    availableCapacity?: number;
    /** Volume UUID string */
    uuid?: string;
}

/**
 * Module for hashing and encoding operations
 *
 * Every function that takes data accepts it as bytes, in any of these forms:
 *  - a `Uint8Array` (or any other typed array) or an `ArrayBuffer`
 *  - an array of numbers from 0 to 255
 *  - a string, which is used as its UTF-8 encoding
 *
 * Anything else throws an error, rather than quietly hashing some other bytes.
 */
declare namespace hs.hashing {
    /**
     * Encode bytes as base64
     * @param data The bytes to encode. A string is encoded as UTF-8
     * @returns Base64 encoded string
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function base64Encode(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Decode a base64 string
     * @param data The base64 string to decode
     * @returns Decoded string, or nil if the input is invalid
     */
    function base64Decode(data: string): string | null;

    /**
     * Encode bytes as base32 (RFC 4648), with `=` padding
     * @param data The bytes to encode. A string is encoded as UTF-8
     * @returns Base32 encoded string
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function base32Encode(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Decode a base32 string (RFC 4648) into bytes
     *
     * Decoding is lenient in the ways people write base32 secrets: letters can be upper or lower case,
     * and spaces, `-` and `=` padding are ignored. Any other character makes the text invalid.
     * @param text The base32 text to decode
     * @returns The decoded bytes, or null if the text isn't valid base32
     */
    function base32Decode(text: string): Uint8Array | null;

    /**
     * Generate the MD5 hash of some bytes
     * @param data The bytes to hash. A string is hashed as UTF-8
     * @returns Hexadecimal MD5 hash
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function md5(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the SHA1 hash of some bytes
     * @param data The bytes to hash. A string is hashed as UTF-8
     * @returns Hexadecimal SHA1 hash
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function sha1(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the SHA256 hash of some bytes
     * @param data The bytes to hash. A string is hashed as UTF-8
     * @returns Hexadecimal SHA256 hash
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function sha256(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the SHA512 hash of some bytes
     * @param data The bytes to hash. A string is hashed as UTF-8
     * @returns Hexadecimal SHA512 hash
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function sha512(data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the hash of some bytes, as bytes
     * @param algorithm The hash algorithm
     * @param data The bytes to hash. A string is hashed as UTF-8
     * @returns The hash
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function digest(algorithm: "MD5" | "SHA1" | "SHA256" | "SHA512", data: Uint8Array | ArrayBuffer | number[] | string): Uint8Array;

    /**
     * Generate the HMAC-MD5 of some bytes with a key
     * @param key The secret key. A string is used as UTF-8
     * @param data The data to authenticate. A string is used as UTF-8
     * @returns Hexadecimal HMAC-MD5
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function hmacMD5(key: Uint8Array | ArrayBuffer | number[] | string, data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the HMAC-SHA1 of some bytes with a key
     * @param key The secret key. A string is used as UTF-8
     * @param data The data to authenticate. A string is used as UTF-8
     * @returns Hexadecimal HMAC-SHA1
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function hmacSHA1(key: Uint8Array | ArrayBuffer | number[] | string, data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the HMAC-SHA256 of some bytes with a key
     * @param key The secret key. A string is used as UTF-8
     * @param data The data to authenticate. A string is used as UTF-8
     * @returns Hexadecimal HMAC-SHA256
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function hmacSHA256(key: Uint8Array | ArrayBuffer | number[] | string, data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the HMAC-SHA512 of some bytes with a key
     * @param key The secret key. A string is used as UTF-8
     * @param data The data to authenticate. A string is used as UTF-8
     * @returns Hexadecimal HMAC-SHA512
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function hmacSHA512(key: Uint8Array | ArrayBuffer | number[] | string, data: Uint8Array | ArrayBuffer | number[] | string): string;

    /**
     * Generate the HMAC (RFC 2104) of some bytes with a key, as bytes
     * @param algorithm The hash algorithm
     * @param key The secret key. A string is used as UTF-8
     * @param data The data to authenticate. A string is used as UTF-8
     * @returns The HMAC
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function hmac(algorithm: "MD5" | "SHA1" | "SHA256" | "SHA512", key: Uint8Array | ArrayBuffer | number[] | string, data: Uint8Array | ArrayBuffer | number[] | string): Uint8Array;

}

/**
 * Information about this Mac's hardware and how busy it is (CPU and memory usage, load
 * average, swap and memory pressure), how long since someone last used it, and whether it is
 * in light or dark mode.
 *
 * Every reading is a single cheap system call, so to monitor something over time, read it from
 * an `hs.timer`. The exception is CPU usage, which macOS only reports as running totals: a
 * percentage needs two readings some time apart, so `cpuUsage()` and `cpuCoreUsage()` return
 * Promises that resolve after the interval you choose.
 *
 * ```js
 * hs.timer.every(5, async () => {
 *     const cpu = await hs.hostinfo.cpuUsage(1)
 *     const mem = hs.hostinfo.memoryUsage()
 *     console.log(`CPU ${cpu.active.toFixed(0)}%, app memory ${(mem.appMemory / 2 ** 30).toFixed(1)} GiB`)
 * })
 * ```
 */
declare namespace hs.hostinfo {
    /**
     * Measures how busy the CPU is, across all of its cores, over an interval.
     *
     * macOS only reports how much CPU time has been spent since the Mac started, so this takes
     * one reading now and another after `seconds`, and reports how the time in between was
     * spent. Nothing blocks while it waits. Shorter intervals react faster but are noisier.
     * @param seconds How long to measure for, in seconds, up to an hour (3600). Defaults to 1.
     * @returns A Promise that resolves with the CPU usage over the interval, or rejects with an `EINVALIDARG` error if `seconds` isn't a positive number no larger than 3600
     */
    function cpuUsage(seconds?: number): Promise<HSCPUUsage>;

    /**
     * Measures how busy each CPU core is over an interval. See `cpuUsage()` for how the
     * measurement works.
     * @param seconds How long to measure for, in seconds, up to an hour (3600). Defaults to 1.
     * @returns A Promise that resolves with one entry per core, in the order macOS numbers them, or rejects with an `EINVALIDARG` error if `seconds` isn't a positive number no larger than 3600
     */
    function cpuCoreUsage(seconds?: number): Promise<HSCPUUsage[]>;

    /**
     * How physical memory is being used right now, in bytes.
     *
     * The fields match the kernel's accounting (what `vm_stat` prints, converted from pages to
     * bytes). Little memory is ever "free" on macOS, since the system keeps recently used files
     * in memory until something else needs it, so `appMemory` is usually the most useful figure.
     * Activity Monitor's "Memory Used" is `appMemory + wired + compressed`.
     * @returns How memory is being used, or `null` if macOS wouldn't say
     */
    function memoryUsage(): {
        /** The physical memory installed */
        total: number;
        /** Memory not being used for anything */
        free: number;
        /** Memory in use that has been used recently */
        active: number;
        /** Memory in use that hasn't been used recently, and can be reclaimed */
        inactive: number;
        /** Memory holding data read ahead of time, in case it's needed */
        speculative: number;
        /** Memory the kernel has locked in place, which can't be compressed or swapped out */
        wired: number;
        /** Memory apps have marked as safe for the system to discard */
        purgeable: number;
        /** Memory used to hold compressed data (Activity Monitor's "Compressed") */
        compressed: number;
        /** Memory used by apps and processes (Activity Monitor's "App Memory") */
        appMemory: number;
        /** Memory holding file contents that can be dropped if needed (Activity Monitor's "Cached Files") */
        cachedFiles: number;
    } | null;

    /**
     * How much swap space is in use, in bytes. macOS grows and shrinks the swap space as it
     * needs to, so `total` changes over time and is 0 when nothing is swapped out.
     * @returns Swap usage, or `null` if macOS wouldn't say
     */
    function swapUsage(): {
        /** The size of the swap space */
        total: number;
        /** How much of it is in use */
        used: number;
        /** How much of it is not in use */
        available: number;
    } | null;

    /**
     * The system load average: the average number of processes running or waiting to run, over
     * the last 1, 5 and 15 minutes.
     * @returns The 1, 5 and 15 minute load averages, or `null` if macOS wouldn't say
     */
    function loadAverage(): number[] | null;

    /**
     * How long it has been since the last keyboard, mouse, trackpad or other input, in seconds.
     *
     * This is the same measure macOS uses to decide when to dim the display or start the screen
     * saver. Input that apps synthesize (including `hs.eventtap`'s) counts as input too.
     * @returns Seconds since the last input, with a fractional part, or `null` if macOS wouldn't say
     */
    function idleTime(): number | null;

    /**
     * How short of memory the system is right now, as macOS judges it. This is the same
     * measure as the graph in Activity Monitor's Memory tab. To be told when it changes, use
     * `on("memoryPressure", ...)`.
     * @returns The memory pressure level, or `null` if macOS wouldn't say
     */
    function memoryPressure(): "normal" | "warning" | "critical" | null;

    /**
     * Whether macOS is using its light or dark appearance right now. When the appearance is set
     * to Auto, this is the one currently in use. To be told when it changes, use
     * `on("interfaceStyle", ...)`.
     * @returns The current interface style
     */
    function interfaceStyle(): "light" | "dark";

    /**
     * Register a listener for host events.
     *
     * - `"memoryPressure"` fires when the system's memory pressure level changes (see `memoryPressure()`). The listener gets the new level.
     * - `"interfaceStyle"` fires when macOS switches between its light and dark appearance (see `interfaceStyle()`), including automatic switches when the appearance is set to Auto. The listener gets the new style.
     * @param event The event to listen for
     * @param listener Called with the new memory pressure level or interface style
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSHostInfoEvent, listener: (value: "normal" | "warning" | "critical" | "light" | "dark") => void): void;

    /**
     * Remove a previously registered host event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSHostInfoEvent, listener: (value: "normal" | "warning" | "critical" | "light" | "dark") => void): void;

    /**
     * Register a listener that fires at most once, the next time a host event happens. See `on()` for the events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSHostInfoEvent, listener: (value: "normal" | "warning" | "critical" | "light" | "dark") => void): void;

    /**
     * The number of logical CPU cores available on this Mac
     */
    const cpuCount: number;

    /**
     * The amount of physical RAM installed on this Mac, in whole gigabytes. `memoryUsage().total`
     * gives the exact amount in bytes.
     */
    const ramAmount: number;

}

/**
 * How a CPU's time was spent over a sampling interval, as percentages
 */
interface HSCPUUsage {
    /** Time spent running user processes */
    user: number;
    /** Time spent in the kernel */
    system: number;
    /** Time spent running low-priority (niced) user processes */
    nice: number;
    /** Time spent idle */
    idle: number;
    /** Time spent doing anything (`user + system + nice`, or `100 - idle`) */
    active: number;
}

/**
 * An event name for `hs.hostinfo.on()`, `hs.hostinfo.off()` and `hs.hostinfo.once()`
 *
 * - `"memoryPressure"`: The system's memory pressure level changed
 * - `"interfaceStyle"`: macOS switched between its light and dark appearance
 */
type HSHostInfoEvent = "memoryPressure" | "interfaceStyle";

/**
 * Module for creating and managing system-wide hotkeys
 */
declare namespace hs.hotkey {
    /**
     * Bind a hotkey
     * @remarks The hotkey stays bound until you disable it, even if you don't keep a reference to it.
     * @param mods An array of modifier key strings (e.g., `["cmd", "shift"]`). Supported names: `cmd` / `command` / `⌘`, `shift` / `⇧`, `alt` / `option` / `⌥`, `ctrl` / `control` / `⌃`.
     * @param key The key: a name or character (e.g. "a", "space", "return", "f1"), resolved through the current keyboard layout (see `hs.keycodes.map`), or a numeric virtual key code, which always means the same physical key
     * @param onPressed A JavaScript function to call when the hotkey is pressed, or null for no callback
     * @param onReleased A JavaScript function to call when the hotkey is released, or null/omitted for no callback
     * @param onRepeat A JavaScript function to call repeatedly while the hotkey is held down, or null/omitted for no repeat
     * @returns A hotkey object, or null if binding failed (including when none of the callbacks is a function — at least one is required)
     */
    function bind(mods: string[], key: string | number, onPressed: (() => void) | null, onReleased?: (() => void) | null, onRepeat?: (() => void) | null): HSHotkey | null;

    /**
     * Get the mapping of key names to key codes that hotkeys use, following the current keyboard layout
     * @returns A dictionary mapping key names to numeric key codes (the same as `hs.keycodes.map`)
     */
    function getKeyCodeMap(): Record<string, number>;

    /**
     * Get the mapping of modifier names to modifier flags
     * @returns A dictionary mapping modifier names to their numeric values
     */
    function getModifierMap(): Record<string, number>;

    /**
     * Create a hotkey without enabling it
     * @param mods An array of modifier key strings (e.g., `["cmd", "shift"]`). Supported names: `cmd` / `command` / `⌘`, `shift` / `⇧`, `alt` / `option` / `⌥`, `ctrl` / `control` / `⌃`.
     * @param key The key: a name or character (e.g. "a", "space", "return", "f1"), resolved through the current keyboard layout (see `hs.keycodes.map`), or a numeric virtual key code, which always means the same physical key
     * @param onPressed A JavaScript function to call when the hotkey is pressed, or null for no callback
     * @param onReleased A JavaScript function to call when the hotkey is released, or null/omitted for no callback
     * @param onRepeat A JavaScript function to call repeatedly while the hotkey is held down, or null/omitted for no repeat
     * @returns A hotkey object, or null if creation failed. Call `.enable()` to activate it.
     */
    function create(mods: string[], key: string | number, onPressed: (() => void) | null, onReleased?: (() => void) | null, onRepeat?: (() => void) | null): HSHotkey | null;

    /**
     * Get a list of all currently-enabled hotkeys
     * @returns The enabled hotkeys
     */
    function getHotkeys(): ({
        /** The hotkey's modifier keys */
        mods: string[];
        /** The key, as it was given when the hotkey was created */
        key: string | number;
        /** The key's virtual key code */
        keyCode: number;
        /** The hotkey's message */
        message: string | null;
        /** Whether the hotkey is enabled */
        enabled: boolean;
    })[];

    /**
     * Check whether macOS itself has already claimed a key combination (e.g. for Spotlight, screenshots, etc.)
     * @param mods An array of modifier key strings
     * @param key A key name or character, or a numeric virtual key code
     * @returns The system's shortcut if the combination is system-assigned, otherwise null
     */
    function systemAssigned(mods: string[], key: string | number): {
        /** The shortcut's virtual key code */
        keyCode: number;
        /** The shortcut's modifier keys, as Carbon modifier flags */
        mods: number;
        /** Whether the shortcut is enabled */
        enabled: boolean;
    } | null;

    /**
     * Check whether a key combination is available to be bound (i.e. not already claimed by macOS)
     * @param mods An array of modifier key strings
     * @param key A key name or character, or a numeric virtual key code
     * @returns True if the combination can be bound, otherwise False
     */
    function assignable(mods: string[], key: string | number): boolean;

    /**
     * Disable and remove every hotkey currently bound to a key combination
     * @param mods An array of modifier key strings
     * @param key A key name or character, or a numeric virtual key code
     */
    function deleteAll(mods: string[], key: string | number): void;

    /**
     * Disable every hotkey currently bound to a key combination, without removing them
     * @param mods An array of modifier key strings
     * @param key A key name or character, or a numeric virtual key code
     */
    function disableAll(mods: string[], key: string | number): void;

    /**
     * Bind a hotkey from a single options object. Like hs.hotkey.bind()/create(), but also
     * accepts a `message` and a `repeat` callback. `message` is available on any hotkey (not
     * just ones created via bindSpec()) by setting `.message` directly on the returned object;
     * see hs.hotkey's message property for exactly when it is shown.
     * @param spec The hotkey to bind
     * @returns A hotkey object, or null if binding failed
     */
    function bindSpec(spec: {
        /** Modifier keys (e.g. ["cmd", "shift"]) */
        mods: string[];
        /** Key name or character (e.g. "h"), or a numeric key code */
        key: string | number;
        /** A description shown as a toast when the hotkey fires */
        message?: string;
        /** Called when the hotkey is pressed */
        pressed?: (() => void) | null;
        /** Called when the hotkey is released */
        released?: (() => void) | null;
        /** Called repeatedly while the hotkey is held down */
        repeat?: (() => void) | null;
    }): any;

    /**
     * Create a new modal hotkey group, optionally entered via a trigger key combination
     * @param mods Modifier keys for the trigger hotkey (e.g. ["cmd", "shift"]). Defaults to an empty array (no modifiers) when omitted
     * @param key Key name or numeric key code for the trigger hotkey (e.g. "h"). Omit it, or pass null or an empty string, for a modal with no trigger
     * @returns A modal object with bind(), enter(), exit(), destroy() methods, isActive property, and onEnter/onExit callbacks
     */
    function createModal(mods?: string[], key?: string | number): HSHotkeyModal;

    /**
     * Create and enable a hotkey that, while held down, displays a list of all currently
     * enabled hotkeys (and their messages, if any) as an on-screen toast.
     * @param mods Modifier keys for the trigger hotkey (e.g. ["cmd", "shift"])
     * @param key Key name or numeric key code for the trigger hotkey (e.g. "/")
     * @returns A hotkey object
     */
    function showHotkeys(mods: any, key: string | number): any;

    /**
     * Duration in seconds for the on-screen toast shown when a hotkey with a
     * `message` set fires. Default is 1.
     */
    let alertDuration: number;

    /**
     * Whether hotkeys bound with a key name move to a different key when the keyboard
     * layout changes, so that they stay on the key that types that character. Default is true.
     *
     * For example, a hotkey bound to `"w"` is on the key US-ANSI calls `W` while a US layout is
     * active, and moves to the key US-ANSI calls `,` when you switch to Dvorak, since that's where
     * Dvorak types `w`. Hotkeys bound with a numeric key code never move.
     *
     * When false, a hotkey stays on whichever key its name resolved to when it was created, as in
     * Hammerspoon v1. Setting this back to true moves existing hotkeys to the current layout.
     * If the new layout doesn't type a hotkey's character and the character has no US-ANSI
     * position either, the hotkey stays where it is and a warning is logged.
     *
     * Avoid binding some hotkeys by key name and others by numeric key code with the same
     * modifiers if you switch layouts. A hotkey that moves onto a key code another hotkey already
     * holds can't be registered there, so it's disabled with an error logged, and it stays
     * disabled until you call its `enable()` again, even after switching back.
     */
    let followsKeyboardLayout: boolean;

}

/**
 * Object representing a system-wide hotkey. You should not create these objects directly, but rather, use the methods in hs.hotkey to instantiate these.
 */
declare class HSHotkey {
    /**
     * Enable the hotkey
     * @remarks An enabled hotkey, and its callbacks, stay alive until it's disabled, even if you don't keep a reference to it
     * @returns True if the hotkey was enabled, otherwise False
     */
    enable(): boolean;

    /**
     * Disable the hotkey
     */
    disable(): void;

    /**
     * Check if the hotkey is currently enabled
     * @returns True if the hotkey is enabled, otherwise False
     */
    isEnabled(): boolean;

    /**
     * Disable and permanently remove this hotkey, releasing all associated resources
     */
    destroy(): void;

    /**
     * The modifier keys this hotkey was bound with, as originally passed to bind()/create()
     */
    readonly mods: string[];

    /**
     * The key this hotkey was bound with, as originally passed to bind()/create()
     */
    readonly key: string | number;

    /**
     * The virtual key code this hotkey is currently registered on. For a hotkey bound by
     * key name this follows the keyboard layout (see `hs.hotkey.followsKeyboardLayout`).
     */
    readonly keyCode: number;

    /**
     * An optional description of what this hotkey does, or null if none was set.
     * When set, it is shown as an on-screen toast via `hs.ui.alert()` (duration controlled by
     * `hs.hotkey.alertDuration`) just before the hotkey's callback runs: before the pressed
     * callback if one exists, otherwise before the released callback if one exists.
     */
    message: string | null;

    /**
     * The callback function to be called repeatedly while the hotkey is held down, or null to remove it. Repeats at the system keyboard-repeat delay/interval, matching how held-down keys repeat elsewhere in macOS.
     */
    onRepeat: (() => void) | null;

    /**
     * The callback function to be called when the hotkey is pressed, or null to remove it
     */
    onPressed: (() => void) | null;

    /**
     * The callback function to be called when the hotkey is released, or null to remove it
     */
    onReleased: (() => void) | null;

}

/**
 * A modal hotkey group returned by hs.hotkey.createModal(). Hotkeys bound to the modal via bind() are only enabled while the modal is active (i.e. between enter() and exit()).
 */
declare class HSHotkeyModal {
    /**
     * Whether the modal is currently active
     */
    isActive: boolean;

    /**
     * Callback invoked when the modal is entered
     */
    onEnter: Function|null;

    /**
     * Callback invoked when the modal is exited
     */
    onExit: Function|null;

    /**
     * Bind a hotkey to this modal. The hotkey is only enabled while the modal is active.
     * @param mods - Modifier keys for the hotkey (e.g. ["cmd", "shift"])
     * @param key - Key name or numeric key code for the hotkey (e.g. "h")
     * @param onPressed - Called when the hotkey is pressed, or null
     * @param onReleased - Called when the hotkey is released, or null/omitted
     * @param onRepeat - Called repeatedly while the hotkey is held down, or null/omitted
     * @returns This modal, for chaining
     */
    bind(mods: string[], key: string | number, onPressed: Function|null, onReleased?: Function|null, onRepeat?: Function|null): HSHotkeyModal;

    /**
     * Enter the modal: its trigger (if any) is disabled and its bound hotkeys are enabled.
     * @returns This modal, for chaining
     */
    enter(): HSHotkeyModal;

    /**
     * Exit the modal: its bound hotkeys are disabled and its trigger (if any) is re-enabled.
     * @returns This modal, for chaining
     */
    exit(): HSHotkeyModal;

    /**
     * Destroy the modal, along with its trigger and all hotkeys bound to it.
     */
    destroy(): void;

}

/**
 * HTTP client module for making network requests from JavaScript.
 *
 * All request methods return Promises that resolve with a result object containing
 * `status` (number), `body` (string), and `headers` (object). On network failure,
 * `status` is -1 and `body` is an empty string.
 *
 * ## Quick start
 *
 * ```js
 * hs.http.get("https://api.example.com/data").then(r => {
 *     if (r.status === 200) {
 *         console.log("Got: " + r.body)
 *     }
 * })
 * ```
 */
declare namespace hs.http {
    /**
     * Perform an HTTP GET request.
     * @param url The URL to request.
     * @param headers Optional dictionary of request headers.
     * @returns Resolves with the HTTP response.
     */
    function get(url: string, headers?: Record<string, string> | null): Promise<{status: number, url: string, body: string, headers: Record<string, string>}>;

    /**
     * Perform an HTTP POST request.
     * @param url The URL to request.
     * @param body Optional request body string.
     * @param headers Optional dictionary of request headers.
     * @returns Resolves with the HTTP response.
     */
    function post(url: string, body?: string | null, headers?: Record<string, string> | null): Promise<{status: number, url: string, body: string, headers: Record<string, string>}>;

    /**
     * Perform an HTTP PUT request.
     * @param url The URL to request.
     * @param body Optional request body string.
     * @param headers Optional dictionary of request headers.
     * @returns Resolves with the HTTP response.
     */
    function put(url: string, body?: string | null, headers?: Record<string, string> | null): Promise<{status: number, url: string, body: string, headers: Record<string, string>}>;

    /**
     * Perform an HTTP request with any method (GET, POST, PUT, DELETE, PATCH, etc.).
     *
     * Use this for methods not covered by the convenience helpers, such as DELETE or PATCH.
     * @param url The URL to request.
     * @param method The HTTP method string (e.g. "DELETE", "PATCH", "HEAD").
     * @param body Optional request body string.
     * @param headers Optional dictionary of request headers.
     * @returns Resolves with the HTTP response.
     */
    function doRequest(url: string, method: string, body?: string | null, headers?: Record<string, string> | null): Promise<{status: number, url: string, body: string, headers: Record<string, string>}>;

    /**
     * URL-encode a string for use as a query parameter value.
     *
     * Encodes characters that are illegal in a URL query string (including `?`, `=`, `+`, `&`, `#`)
     * using percent-encoding.
     * @param string The string to encode.
     * @returns The percent-encoded string.
     */
    function encodeForQuery(string: string): string;

    /**
     * Parse a URL into its component parts.
     * @param url The URL string to parse.
     * @returns The parts of the URL, with only the fields present in it, or `null` if the URL is unparseable.
     */
    function urlParts(url: string): {
        /** e.g. `"https"` */
        scheme?: string;
        host?: string;
        port?: number;
        user?: string;
        password?: string;
        /** The path, which may be empty */
        path: string;
        /** The query string, without the `?` */
        query?: string;
        /** The fragment, without the `#` */
        fragment?: string;
        /** The items of the query string */
        queryItems?: {name: string, value: string}[];
    } | null;

    /**
     * Convert HTML entities in a string to their UTF-8 character equivalents.
     *
     * Handles named entities (e.g. `&amp;`, `&lt;`, `&copy;`), decimal numeric references
     * (`&#38;`), and hexadecimal numeric references (`&#x26;`).
     * @param string The string containing HTML entities.
     * @returns The string with HTML entities replaced by their UTF-8 characters.
     */
    function convertHtmlEntities(string: string): string;

    /**
     * Open a WebSocket connection to the given URL.
     *
     * The connection begins immediately. Use the returned object's chainable setter methods to
     * register event callbacks. The connection stays open, with its callbacks, until either end
     * closes it, even if you don't keep a reference to it. It is automatically closed when
     * `hs.reload()` is called or the engine shuts down.
     * @param url The WebSocket URL (`ws://` or `wss://`).
     * @returns An `HSWebSocket` object, or `null` if the URL is invalid.
     */
    function openWebSocket(url: string): HSWebSocket | null;

}

/**
 * A WebSocket client connection created by `hs.http.openWebSocket()`.
 *
 * The connection opens immediately when returned. Use the chainable setter methods to register
 * event callbacks, then call `send()` to transmit messages.
 *
 * Do not instantiate `HSWebSocket` directly — use `hs.http.openWebSocket()`.
 */
declare class HSWebSocket {
    /**
     * Set the callback invoked when the connection is established.
     * @param callback Called when the connection opens.
     * @returns This WebSocket, for chaining.
     */
    setOpenCallback(callback: () => void): HSWebSocket;

    /**
     * Set the callback invoked when a text message is received from the server.
     * @param callback Called with each received message.
     * @returns This WebSocket, for chaining.
     */
    setMessageCallback(callback: (message: string) => void): HSWebSocket;

    /**
     * Set the callback invoked when the connection is closed by the remote end.
     * @param callback Called with the WebSocket close code and reason.
     * @returns This WebSocket, for chaining.
     */
    setCloseCallback(callback: (code: number, reason: string) => void): HSWebSocket;

    /**
     * Set the callback invoked when a connection or protocol error occurs.
     * @param callback Called with the error description.
     * @returns This WebSocket, for chaining.
     */
    setErrorCallback(callback: (error: string) => void): HSWebSocket;

    /**
     * Send a text message to the server.
     *
     * The connection must be open (`readyState === 1`).
     * @param message The text message to send.
     * @returns This WebSocket, for chaining.
     */
    send(message: string): HSWebSocket;

    /**
     * Close the WebSocket connection with a normal closure code (1000).
     *
     * If a close callback is registered, it is invoked synchronously.
     */
    close(): void;

    /**
     * Destroy this WebSocket, releasing all resources without invoking callbacks.
     *
     * Called automatically by `hs.http.shutdown()`. After `destroy()`, do not use this object.
     */
    destroy(): void;

    /**
     * A unique identifier for this connection (UUID string).
     */
    readonly identifier: string;

    /**
     * The current connection state.
     *
     * - `0` = Connecting
     * - `1` = Open
     * - `2` = Closing
     * - `3` = Closed
     */
    readonly readyState: number;

}

/**
 * Module for creating and managing HTTP servers.
 *
 * Create a server with `hs.httpserver.create()`, configure it with chainable setters,
 * then call `start()`. The server accepts both synchronous and async (Promise-returning)
 * request handler callbacks.
 *
 * ## Quick start
 *
 * ```js
 * const server = hs.httpserver.create()
 *     .setPort(8080)
 *     .setCallback((method, path, headers, body) => {
 *         return {body: "<h1>Hello from Hammerspoon!</h1>", status: 200, headers: {"Content-Type": "text/html"}}
 *     })
 *     .start()
 * console.log("Listening on port " + server.getPort())
 * ```
 *
 * ## Choosing who can connect
 *
 * A server accepts connections from other computers on your network, unless you restrict it
 * before you start it:
 *
 * ```js
 * // Only this Mac can connect
 * const server = hs.httpserver.create()
 *     .setPort(8080)
 *     .setInterface("localhost")
 *     .setCallback(handler)
 *     .start()
 * ```
 *
 * ## Async callback
 *
 * ```js
 * server.setCallback(async (method, path, headers, body) => {
 *     const data = await hs.http.get("https://api.example.com/data")
 *     return {body: data.body, status: 200, headers: {"Content-Type": "application/json"}}
 * })
 * ```
 *
 * ## Static file serving
 *
 * ```js
 * const server = hs.httpserver.create()
 *     .setPort(8080)
 *     .setDocumentRoot("/Users/me/Sites")
 *     .start()
 * ```
 *
 * ## TLS (HTTPS)
 *
 * Hammerspoon 2 cannot generate TLS certificates itself, you will need to supply a p12 file, which you can generate with:
 * ```bash
 * openssl genrsa -out key.pem 2048
 * openssl req -new -x509 -key key.pem -out cert.pem -days 365
 * openssl pkcs12 -export -out identity.p12 -inkey key.pem -in cert.pem
 * ```
 *
 * ```js
 * const server = hs.httpserver.create()
 *     .setPort(8443)
 *     .setTLSFromPKCS12("/path/to/identity.p12", "passphrase")
 *     .setCallback(handler)
 *     .start()
 * ```
 *
 * To keep the p12 file and its passphrase out of your config, store it in the keychain once
 * with `hs.keychain.importIdentity()`, and then use it by name:
 *
 * ```js
 * // Once, from the Console:
 * hs.keychain.importIdentity("my server", "/path/to/identity.p12", "passphrase")
 *
 * // Then in your config:
 * const server = hs.httpserver.create()
 *     .setPort(8443)
 *     .setTLSFromKeychain("my server")
 *     .setCallback(handler)
 *     .start()
 * ```
 */
declare namespace hs.httpserver {
    /**
     * Create a new HTTP server instance.
     *
     * The server is not running until you call `start()` on the returned object.
     * @returns A new `HSHTTPServer` instance.
     */
    function create(): HSHTTPServer;

}

/**
 * An HTTP server instance created by `hs.httpserver.create()`.
 *
 * Configure with chainable setter methods, then call `start()` to begin accepting connections.
 * The server supports synchronous and async (Promise-returning) request callbacks, optional
 * static file serving, HTTP Basic authentication, Bonjour advertisement, and TLS via PKCS#12.
 *
 * Do not instantiate `HSHTTPServer` directly — use `hs.httpserver.create()`.
 */
declare class HSHTTPServer {
    /**
     * Set the TCP port to listen on. Must be called before `start()`.
     *
     * Pass 0 to let the OS assign an available port (use `getPort()` after `start()` to discover it).
     * @param port TCP port number (0–65535).
     * @returns This server, for chaining.
     */
    setPort(port: number): HSHTTPServer;

    /**
     * Set the network interface to listen on. Must be called before `start()`.
     *
     * The server only accepts connections that arrive on that interface:
     * - `null` listens on all interfaces (the default), so other computers on your network can connect.
     * - `"localhost"` or `"loopback"` only accepts connections from this Mac, made to `localhost`,
     *   `127.0.0.1` or `::1`.
     * - An interface name, such as `"en0"`, only accepts connections that arrive on that interface.
     *   This doesn't include connections to `localhost`.
     * - An IP address only accepts connections made to that address, which must be one of this Mac's.
     *
     * If there's no such interface, `start()` logs an error and doesn't start, rather than listening
     * on all interfaces. `hs.network.interfaces()` lists the names.
     * @param iface Interface name or IP address string, or `null` for all interfaces.
     * @returns This server, for chaining.
     */
    setInterface(iface: string | null): HSHTTPServer;

    /**
     * Set a password required for Basic authentication.
     *
     * When set, every request must supply an `Authorization: Basic` header with any
     * username and the configured password. Pass `null` to disable authentication.
     * @param password The required password, or `null` to remove authentication.
     * @returns This server, for chaining.
     */
    setPassword(password: string | null): HSHTTPServer;

    /**
     * Set the maximum allowed incoming request body size in bytes.
     *
     * Requests with a body exceeding this limit receive a 413 response. Defaults to 10 MB.
     * @param size Maximum body size in bytes.
     * @returns This server, for chaining.
     */
    setMaxBodySize(size: number): HSHTTPServer;

    /**
     * Set the Bonjour service name advertised on the local network.
     *
     * Only used when Bonjour is enabled via `setBonjour(true)`.
     * @param name The Bonjour service name.
     * @returns This server, for chaining.
     */
    setName(name: string): HSHTTPServer;

    /**
     * Enable or disable Bonjour advertisement of this server on the local network.
     * @param enable `true` to advertise via Bonjour, `false` to disable (default).
     * @returns This server, for chaining.
     */
    setBonjour(enable: boolean): HSHTTPServer;

    /**
     * Set the request handler callback.
     *
     * The callback receives `(method, path, headers, body, query)` and must return either:
     * - A plain object `{body, status, headers}` for a synchronous response.
     * - A Promise resolving to `{body, status, headers}` for an async response.
     *
     * `path` never includes the query string. `query` is an object mapping each query parameter name
     * to its percent-decoded value (`+` is decoded as a space). A parameter that appears more than once
     * maps to an array of its values, in order. A parameter with no `=` maps to an empty string. If the
     * request has no query string, `query` is an empty object.
     *
     * If the callback returns `null` or `undefined`, the server falls through to static file serving
     * (if a document root is set), or responds with 404.
     * @param callback The request handler, or `null` to clear.
     * @returns This server, for chaining.
     */
    setCallback(callback: ((method: string, path: string, headers: Record<string, string>, body: string, query: Record<string, string | string[]>) => ({body: string, status: number, headers: Record<string, string>} | Promise<{body: string, status: number, headers: Record<string, string>}>)) | null): HSHTTPServer;

    /**
     * Set the filesystem path to serve static files from.
     *
     * When a document root is set, requests not handled by the callback are served as
     * static files from this directory. Pass `null` to disable static file serving.
     * @param path Absolute path to a directory, or `null` to disable.
     * @returns This server, for chaining.
     */
    setDocumentRoot(path: string | null): HSHTTPServer;

    /**
     * Set the list of index filenames checked when a directory is requested.
     *
     * Defaults to `["index.html", "index.htm"]`. Files are checked in order.
     * @param files Array of filename strings.
     * @returns This server, for chaining.
     */
    setDirectoryIndex(files: string[]): HSHTTPServer;

    /**
     * Enable or disable directory listing for requests that map to a directory with no index file.
     *
     * When disabled (the default), directory requests without an index file return 403.
     * @param allow `true` to serve directory listings, `false` to return 403 (default).
     * @returns This server, for chaining.
     */
    setAllowDirectoryListing(allow: boolean): HSHTTPServer;

    /**
     * Configure TLS using a PKCS#12 (.p12) identity file.
     *
     * When TLS is configured, the server accepts HTTPS connections. The `.p12` file must
     * contain both the certificate and the private key. If it can't be loaded, `start()` logs
     * an error and doesn't start, rather than serving without encryption.
     * @param path Absolute path to the `.p12` file.
     * @param password The password protecting the `.p12` file.
     * @returns This server, for chaining.
     */
    setTLSFromPKCS12(path: string, password: string): HSHTTPServer;

    /**
     * Configure TLS using a certificate and private key (an identity) from the keychain.
     *
     * When TLS is configured, the server accepts HTTPS connections. The identity is one stored
     * with `hs.keychain.importIdentity()` under `name`, or else one in your login keychain whose
     * certificate is called `name`, as Keychain Access shows it (usually the certificate's common name).
     * If there's no such identity, `start()` logs an error and doesn't start, rather than serving
     * without encryption.
     * @remarks For an identity in your login keychain, macOS may ask for permission to use the private key the first time a client connects
     * @param name The name of the identity
     * @returns This server, for chaining.
     */
    setTLSFromKeychain(name: string): HSHTTPServer;

    /**
     * Start the server and begin accepting connections.
     *
     * The server must be configured before calling `start()`. To restart the server with new
     * settings, call `stop()` followed by `start()`.
     * @remarks A running server, and its callbacks, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns This server, for chaining.
     */
    start(): HSHTTPServer;

    /**
     * Stop the server and close all connections.
     * @returns This server, for chaining.
     */
    stop(): HSHTTPServer;

    /**
     * Destroy this server, releasing all resources.
     *
     * After calling `destroy()`, the server object should not be used.
     */
    destroy(): void;

    /**
     * Get the TCP port the server is currently listening on.
     *
     * Returns 0 if the server is not running.
     * @returns The TCP port number.
     */
    getPort(): number;

    /**
     * Get the configured Bonjour service name.
     * @returns The Bonjour service name.
     */
    getName(): string;

    /**
     * Get the configured network interface, or `null` if listening on all interfaces.
     * @returns The interface name or IP address string, or `null`.
     */
    getInterface(): string | null;

    /**
     * Register a WebSocket handler for a URL path.
     *
     * When a client connects and performs a WebSocket upgrade handshake on `path`, the callback
     * is invoked with three arguments: `event` (string), `connection` (HSWebSocketConnection),
     * and `message` (string).
     *
     * **Events:**
     * - `"connected"` — a new client connected; `message` is `""`.
     * - `"message"` — the client sent a text frame; `message` contains the text.
     * - `"closed"` — the client disconnected; `message` is `""`.
     *
     * Pass `null` to remove the WebSocket handler for the path.
     * @param path The URL path to handle WebSocket connections on (e.g. `"/ws"`).
     * @param callback The event handler, or `null` to remove.
     * @returns This server, for chaining.
     */
    setWebSocketCallback(path: string, callback: ((event: string, connection: HSWebSocketConnection, message: string) => void) | null): HSHTTPServer;

    /**
     * A unique identifier for this server instance (UUID string).
     */
    readonly identifier: string;

}

/**
 * A WebSocket connection to a single client, passed to the callback registered with
 * `server.setWebSocketCallback()`.
 *
 * Use `send()` to push messages to the connected client and `close()` to end the connection.
 *
 * Do not instantiate `HSWebSocketConnection` directly — it is created by the server when a
 * client performs a WebSocket upgrade.
 */
declare class HSWebSocketConnection {
    /**
     * Send a text message to the connected WebSocket client.
     * @param message The text message to send.
     */
    send(message: string): void;

    /**
     * Close the WebSocket connection to the client.
     *
     * Sends a WebSocket close frame and cancels the underlying TCP connection.
     */
    close(): void;

    /**
     * Destroy this connection object, releasing all resources.
     */
    destroy(): void;

    /**
     * A unique identifier for this connection (UUID string).
     */
    readonly identifier: string;

}

/**
 * Module for enabling CLI access to Hammerspoon 2 via the `hs2` command-line tool.
 *
 * IPC must be explicitly started from your configuration — it does not run by default.
 * Once started, the `hs2` command-line tool can evaluate JavaScript interactively, with
 * live log messages.
 *
 * `hs2` and Hammerspoon 2 talk to each other via XPC, through a small broker process
 * (`HammerspoonIPCBroker`) that ships inside the app bundle. The first call to `start()`
 * registers the broker with launchd as a background item, which macOS will tell you about
 * in a notification. If the broker is disabled in System Settings → General →
 * Login Items & Extensions, IPC will not work until it is re-enabled. launchd starts the
 * broker on demand, and it exits by itself when nothing has been connected for a while.
 *
 * Communication is secured with a same-team code-signing requirement in release builds,
 * so only binaries signed with the same Team ID can connect.
 *
 * ## Quick start
 *
 * ```js
 * // In your Hammerspoon 2 config (init.js):
 * hs.ipc.start()
 * ```
 *
 * Install the CLI tool once:
 * ```js
 * hs.ipc.installBinary()   // symlinks hs2 to /usr/local/bin/hs2
 * ```
 *
 * Then run `hs2` in a terminal. It shows a full-screen console, like Hammerspoon 2's Console
 * window: type JavaScript to evaluate it, with Tab completion and history, while results and log
 * messages scroll above. `^D` quits, and the console's output goes with it.
 *
 * Choose which log messages it shows (`info` and above by default):
 * ```bash
 * hs2 --log-level debug
 * ```
 *
 * To select text with the mouse, hold Fn in Terminal, Option in iTerm2, or Shift in most other
 * terminals. `hs2 --help` lists the rest of its keys and options.
 *
 * With `--no-prompt`, or in a terminal that can't show the console (such as an Emacs shell), `hs2`
 * reads and evaluates a line at a time instead.
 *
 * JavaScript can also be piped or redirected into `hs2`, one statement per line. When it
 * isn't running interactively, `hs2` exits with status 65 if any of the lines threw an
 * error, and 1 if it couldn't reach Hammerspoon 2 at all:
 * ```bash
 * echo 'hs.reload()' | hs2 --no-prompt || echo "failed with status $?"
 * hs2 --no-prompt < script.js
 * ```
 */
declare namespace hs.ipc {
    /**
     * Start accepting commands from `hs2`.
     *
     * Registers the IPC broker with launchd (if it isn't already registered) and connects to it.
     * In release builds, only processes signed with the same Team ID can connect.
     * Calling `start()` when already running logs a warning and does nothing.
     * Problems, such as the broker having been disabled in System Settings, are logged to the console.
     *
     * Only one running copy of Hammerspoon 2 can receive commands from `hs2` at a time. If another
     * copy calls `start()`, it takes over, and this copy stops (with a warning in the console).
     */
    function start(): void;

    /**
     * Stop accepting commands from `hs2`.
     *
     * Disconnects from the IPC broker. Any running `hs2` sessions stay open, and will
     * work again if `start()` is called.
     */
    function stop(): void;

    /**
     * Install the `hs2` command-line tool to the given directory as a symlink.
     *
     * Creates a symlink in the target directory that points to the `hs2` binary inside the
     * Hammerspoon 2 app bundle. Using a symlink means the CLI automatically reflects any
     * app update without reinstalling. Any existing `hs2` file at that path is replaced.
     *
     * The directory must be on your `$PATH` for `hs2` to work without a full path.
     *
     * **Permissions:** `/usr/local/bin` is typically user-writable on Intel Macs with Homebrew.
     * On Apple Silicon, prefer `/opt/homebrew/bin`. On a stock Mac (no Homebrew), both
     * directories require root — if this method returns `false`, run the logged command in
     * a terminal with `sudo`.
     * @param directory Directory to install into. Defaults to `/usr/local/bin`.
     * @returns `true` on success, `false` on error (details logged to the console).
     */
    function installBinary(directory?: string): boolean;

    /**
     * Remove the `hs2` command-line tool from the given directory.
     * @param directory Directory to remove from. Defaults to `/usr/local/bin`.
     * @returns `true` on success, `false` if not found or on error.
     */
    function uninstallBinary(directory?: string): boolean;

    /**
     * Check whether the `hs2` command-line tool exists at the given directory.
     * @param directory Directory to check. Defaults to `/usr/local/bin`.
     * @returns `true` if an `hs2` binary exists at that path.
     */
    function isBinaryInstalled(directory?: string): boolean;

    /**
     * Whether Hammerspoon 2 is currently connected to the IPC broker, and so can receive commands from `hs2`.
     *
     * Connecting happens in the background, so this becomes `true` shortly after `start()` is called.
     */
    const isListening: boolean;

}

/**
 * Module for querying and controlling CapsLock state, and for enumerating attached keyboards
 * and controlling their LEDs individually.
 */
declare namespace hs.keyboard {
    /**
     * Checks the system-wide state of CapsLock.
     *
     * This reflects a single, global lock state shared by every attached keyboard — macOS has
     * no public API to query the functional (character-affecting) CapsLock state independently
     * per keyboard. For a genuinely per-keyboard signal, see `keyboardCapsLockState()`, which
     * reads each keyboard's own CapsLock LED.
     * @returns true if CapsLock is currently on, false otherwise
     */
    function capsLockState(): boolean;

    /**
     * Sets the system-wide state of CapsLock.
     * @param state true to turn CapsLock on, false to turn it off
     * @returns The new state, or false if the change could not be applied
     */
    function setCapsLockState(state: boolean): boolean;

    /**
     * Toggles the system-wide state of CapsLock.
     * @returns The new state, or false if the change could not be applied
     */
    function toggleCapsLockState(): boolean;

    /**
     * Sets a keyboard LED on every attached keyboard that has one.
     * @remarks Requires Input Monitoring permission — see `hs.permissions.requestInputMonitoring()`.
     * @param name The LED to set — one of `"caps"`, `"scroll"`, or `"num"`
     * @param state true to turn the LED on, false to turn it off
     * @returns true if the LED was successfully set on at least one keyboard
     */
    function setLED(name: string, state: boolean): boolean;

    /**
     * Returns all currently attached keyboard HID devices.
     * @returns The attached keyboards
     */
    function attachedKeyboards(): {
        /** The keyboard's ID, for `keyboardCapsLockState()` and `setKeyboardLED()` */
        keyboardID: number;
        /** The keyboard's product name, or `""` if it doesn't have one */
        productName: string;
        /** The keyboard's manufacturer, or `""` if it doesn't have one */
        vendorName: string;
        /** The USB product ID */
        productID: number;
        /** The USB vendor ID */
        vendorID: number;
        /** The keyboard's serial number, if it has one */
        serialNumber?: string;
        /** Where the keyboard is attached, if known */
        locationID?: number;
    }[];

    /**
     * Checks a specific keyboard's own CapsLock LED state.
     *
     * Unlike `capsLockState()`, this queries the individual keyboard identified by `keyboardID`
     * (from `attachedKeyboards()`), reflecting how modern macOS tracks CapsLock independently per
     * physical keyboard.
     * @remarks Requires Input Monitoring permission — see `hs.permissions.requestInputMonitoring()`.
     * @param keyboardID A keyboard identifier, as returned by `attachedKeyboards()`
     * @returns true if that keyboard's CapsLock LED is on, false if it is off, unavailable, or the keyboard was not found
     */
    function keyboardCapsLockState(keyboardID: number): boolean;

    /**
     * Sets a specific keyboard's LED, leaving all other attached keyboards untouched.
     * @remarks Requires Input Monitoring permission — see `hs.permissions.requestInputMonitoring()`.
     * @param keyboardID A keyboard identifier, as returned by `attachedKeyboards()`
     * @param name The LED to set — one of `"caps"`, `"scroll"`, or `"num"`
     * @param state true to turn the LED on, false to turn it off
     * @returns true if the LED was successfully set
     */
    function setKeyboardLED(keyboardID: number, name: string, state: boolean): boolean;

}

/**
 * Store small secrets, such as passwords, API tokens and TOTP seeds, in the macOS keychain,
 * so they don't have to live in your config files.
 *
 * Each secret is identified by a `service` and an `account`, both strings of your choosing.
 * A good convention is to use a host name or a Spoon's name as the service, and a user name
 * as the account.
 *
 * Secrets are kept in Hammerspoon 2's own part of the keychain (its keychain access group).
 * Other apps can't read, list or even see them, and Hammerspoon 2 can't see any other app's
 * items, such as the passwords saved in the Passwords app. Bear in mind that any code running
 * in Hammerspoon 2, including every Spoon you load, can read every secret stored here, unless
 * it's stored with `requireUserPresence`.
 *
 * Secrets can be read while the screen is locked, once you've logged in, so timers and
 * watchers can use them. Reading a secret is asynchronous, because macOS may need to ask you
 * to authenticate first.
 *
 * Errors are thrown (or rejected, for `get()`) as `Error`s with a `code` property:
 *
 * | Code | Meaning |
 * |------|---------|
 * | `EINVALIDARG` | An argument or option is missing or malformed |
 * | `ENOENTITLEMENT` | This copy of Hammerspoon 2 can't use the keychain, see `isAvailable` |
 * | `ECANCELED` | You cancelled the authentication prompt |
 * | `EAUTH` | Authentication failed |
 * | `EINTERACTION` | The keychain needed to ask you something, but couldn't |
 * | `EUNAVAILABLE` | The keychain isn't available, e.g. before you've logged in |
 * | `ENOENT` | A file to import can't be read |
 * | `EEXIST` | A certificate or private key to import is already stored under another name |
 * | `EKEYCHAIN` | Any other keychain error. The message includes its `OSStatus`, which is also in the `status` property |
 *
 * ## Quick start
 *
 * Store a secret once, from the Console:
 *
 * ```js
 * hs.keychain.set("api.example.com", "me", "my-api-token")
 * ```
 *
 * Then use it in your config:
 *
 * ```js
 * hs.keychain.get("api.example.com", "me").then(token => {
 *     return fetch("https://api.example.com/things", {
 *         headers: { Authorization: `Bearer ${token}` }
 *     })
 * }).then(response => response.json())
 *   .then(things => console.log(`${things.length} things`))
 *   .catch(err => console.error(err.message))
 * ```
 *
 * ## HTTP basic authentication
 *
 * ```js
 * const user = "me"
 * hs.keychain.get("intranet.example.com", user).then(password => {
 *     return fetch("https://intranet.example.com/status", {
 *         headers: { Authorization: "Basic " + hs.hashing.base64Encode(`${user}:${password}`) }
 *     })
 * }).then(response => console.log(`Status: ${response.status}`))
 *   .catch(err => console.error(err.message))
 * ```
 *
 * ## Certificates
 *
 * Certificates, and certificates with their private keys (identities), can be stored under a
 * name of your choosing, and then used by name for TLS, so neither the certificate files nor
 * their passphrases have to stay on disk or in your config:
 *
 * - `hs.httpserver`'s `setTLSFromKeychain(name)` and `hs.socket`'s
 *   `enableServerTLSFromKeychain(name)` serve TLS with an identity
 * - `hs.mqtt`'s `caCertificate: "keychain:<name>"` option trusts certificates, and its
 *   `clientCertificate: "keychain:<name>"` option identifies the client with an identity
 *
 * Those look for a certificate stored here first, then for one in your login keychain.
 *
 * ```js
 * // Once, from the Console:
 * hs.keychain.importIdentity("my server", "~/Downloads/server.p12", "the passphrase")
 *
 * // Then in your config:
 * const server = hs.httpserver.create().setPort(8443).setTLSFromKeychain("my server")
 * ```
 */
declare namespace hs.keychain {
    /**
     * Store a secret, replacing any secret already stored for the same service and account.
     * @param service What the secret is for, such as a host name or a Spoon's name. Can't be empty.
     * @param account Whose secret it is, such as a user name. Can't be empty.
     * @param secret The secret itself
     * @param options How to store the secret
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function set(service: string, account: string, secret: string, options?: {
        /** A name for the secret, shown by `items()` */
        label?: string;
        /** A note about the secret, shown by `items()` */
        comment?: string;
        /** Ask you to authenticate (with Touch ID, an Apple Watch, or your password) each time the secret is read. Such secrets aren't listed by `items()`, but can be replaced and removed without authenticating. Defaults to false. */
        requireUserPresence?: boolean;
        /** Sync the secret to your other Macs through iCloud Keychain. Defaults to false. Can't be combined with `requireUserPresence`. */
        synchronizable?: boolean;
    } | null): void;

    /**
     * Read a secret. If it was stored with `requireUserPresence`, macOS asks you to
     * authenticate first, and the Promise settles once you have.
     * @param service The service the secret was stored with
     * @param account The account the secret was stored with
     * @param reason Why the secret is needed, shown in the authentication prompt, as in "Hammerspoon 2 is trying to *reason*"
     * @returns A Promise that resolves to the secret, or null if there's no secret for that service and account, and rejects with an `Error` if it can't be read (e.g. with code `ECANCELED` if you cancel the authentication prompt)
     */
    function get(service: string, account: string, reason?: string | null): Promise<string|null>;

    /**
     * Remove a secret
     * @param service The service the secret was stored with
     * @param account The account the secret was stored with
     * @returns true if the secret was removed, false if there was no such secret
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function remove(service: string, account: string): boolean;

    /**
     * List the stored secrets, without the secrets themselves. Secrets stored with
     * `requireUserPresence` aren't listed, because macOS won't reveal anything about them,
     * not even that they exist, until you authenticate, and listing never asks you to.
     * @param service Only list the secrets for this service. Lists every secret if omitted.
     * @returns The stored secrets, sorted by service and then account
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function items(service?: string | null): Array<{service: string, account: string, label?: string, comment?: string, created?: Date, modified?: Date, synchronizable: boolean}>;

    /**
     * Store a certificate and its private key (an identity) from a PKCS#12 (`.p12`) file,
     * replacing any certificates already stored under the same name. Once stored, the private key
     * can be used for TLS, but can't be read back out. The file can be deleted afterwards.
     *
     * A PKCS#12 file can be exported from Keychain Access, or made from a certificate and key
     * with `openssl pkcs12 -export -in cert.pem -inkey key.pem -out identity.p12`.
     * @param name The name to store it under, which is how other modules find it. Can't be empty.
     * @param path The path of the PKCS#12 file
     * @param passphrase The file's passphrase, if it has one
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function importIdentity(name: string, path: string, passphrase?: string | null): void;

    /**
     * Store the certificates in a PEM or DER file, such as a private certificate authority's, so
     * other modules can trust them, replacing any certificates already stored under the same name.
     * A PEM file may hold several certificates, which are all stored under the name.
     * @param name The name to store them under, which is how other modules find them. Can't be empty.
     * @param path The path of the PEM or DER file
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function importCertificate(name: string, path: string): void;

    /**
     * Remove the certificates, and any private key, stored under a name
     * @param name The name they were stored under
     * @returns true if they were removed, false if nothing was stored under that name
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function removeCertificate(name: string): boolean;

    /**
     * List the stored certificates
     * @returns The stored certificates, sorted by name. `subject` is the certificate's subject, usually its common name, and `hasPrivateKey` is true for an identity stored with `importIdentity()`.
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function certificates(): Array<{name: string, subject?: string, expires?: Date, hasPrivateKey: boolean}>;

    /**
     * Whether this copy of Hammerspoon 2 can use the keychain. Copies built without code
     * signing (such as development builds made with signing turned off) can't, and every
     * other function then throws an `ENOENTITLEMENT` error.
     */
    const isAvailable: boolean;

}

/**
 * Access information about the current keyboard layout and input sources, and respond to changes.
 *
 * ## Reading the current layout
 *
 * ```js
 * console.log("Layout: " + hs.keycodes.currentLayout())
 * console.log("Source ID: " + hs.keycodes.currentSourceID())
 * ```
 *
 * ## Key code mapping
 *
 * Key codes identify physical keys, while characters depend on the keyboard layout. `map` and
 * `names` follow the current layout, so on Dvorak `map["w"]` is the key code of the key that
 * types `w` there.
 *
 * ```js
 * // Look up a keycode by name
 * const code = hs.keycodes.map["a"]    // e.g. 0 on ANSI US
 * // Look up a name by keycode
 * const name = hs.keycodes.names[0]    // e.g. "a"
 * ```
 *
 * ## Switching layouts
 *
 * ```js
 * hs.keycodes.setLayout("British")
 * ```
 *
 * ## Watching for input source changes
 *
 * ```js
 * hs.keycodes.on('change', () => {
 *     console.log("Switched to: " + hs.keycodes.currentLayout())
 * })
 * ```
 */
declare namespace hs.keycodes {
    /**
     * Returns the localized name of the current keyboard layout.
     *
     * Uses the base keyboard layout, which is the underlying layout even when an input
     * method (such as a CJK input method) is also active.
     * @returns The display name of the active layout (e.g. `"U.S."`, `"British"`), or `null`.
     */
    function currentLayout(): string | null;

    /**
     * Returns the localized name of the active input method, or `null` if none is active.
     *
     * Input methods are distinct from keyboard layouts. They provide complex character
     * composition such as CJK input. Returns `null` when using a plain keyboard layout
     * with no input method overlay.
     * @returns The display name of the active input method (e.g. `"Hiragana"`), or `null`.
     */
    function currentMethod(): string | null;

    /**
     * Returns the reverse-DNS identifier of the currently selected keyboard input source.
     * @returns A string such as `"com.apple.keylayout.US"`, or `null` if unavailable.
     */
    function currentSourceID(): string | null;

    /**
     * Returns the localized names of all currently enabled keyboard layouts.
     * @returns An array of layout name strings (e.g. `["U.S.", "British", "French"]`).
     */
    function layouts(): string[];

    /**
     * Returns the localized names of all currently enabled input methods.
     *
     * Includes both input methods with modes (e.g. each of Japanese's Hiragana and Katakana) and
     * input methods with a single mode.
     * @returns An array of input method name strings. May be empty if none are enabled.
     */
    function methods(): string[];

    /**
     * Switches the active keyboard layout to the one with the given localized name.
     * @param layoutName The localized name of the layout to activate (e.g. `"U.S."`). Use `layouts()` to enumerate valid names.
     * @returns `true` if the layout was found and selected, `false` otherwise.
     */
    function setLayout(layoutName: string): boolean;

    /**
     * Switches the active input method to the one with the given localized name.
     *
     * The app with keyboard focus is asked to switch, the way the Input menu does it, so the
     * input method is ready for typing straight away even though Hammerspoon isn't focused.
     * @param methodName The localized name of the input method to activate. Use `methods()` to enumerate valid names.
     * @returns `true` if the method was found and selected, `false` otherwise.
     */
    function setMethod(methodName: string): boolean;

    /**
     * Switches the active input source to the one with the given reverse-DNS identifier.
     *
     * When the source is an input method, the app with keyboard focus is asked to switch, the way
     * the Input menu does it, so the input method is ready for typing straight away even though
     * Hammerspoon isn't focused.
     * @param sourceID The input source ID to activate (e.g. `"com.apple.keylayout.British"`). Use `currentSourceID()` to see the current value.
     * @returns `true` if the source was found and selected, `false` otherwise.
     */
    function setSourceID(sourceID: string): boolean;

    /**
     * Register a listener that fires whenever the keyboard input source changes.
     * Read `currentLayout()`, `currentSourceID()`, or `map` inside the listener to inspect the new
     * state.
     * @param event The event to listen for (the only event this module emits)
     * @param listener Called with no arguments when the input source changes
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSKeycodesEvent, listener: () => void): void;

    /**
     * Remove a previously registered input source change listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSKeycodesEvent, listener: () => void): void;

    /**
     * Register a listener that fires at most once, the next time the keyboard input source changes.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSKeycodesEvent, listener: () => void): void;

    /**
     * A mapping from key names to macOS virtual key codes, following the current keyboard layout.
     *
     * This is the same mapping `hs.hotkey` and `hs.eventtap` use to turn a key name into a key
     * code. For the reverse direction, use `names`. The map is rebuilt automatically whenever
     * the keyboard input source changes.
     *
     * Names include:
     * - **Characters**: every character the current layout types with no modifiers held. Characters
     *   the layout doesn't type (e.g. `1` on AZERTY) map to their US-ANSI key position.
     * - **Punctuation words**: `minus`, `equal`, `leftbracket`, `rightbracket`, `backslash`,
     *   `semicolon`, `quote`, `comma`, `period`, `slash`, `grave`. Each is the key that types that
     *   character in the current layout, so `comma` and `,` are always the same key.
     * - **Function keys**: `f1`–`f20`
     * - **Navigation**: `home`, `end`, `pageup`, `pagedown`, `left`, `right`, `up`, `down`
     * - **Numpad**: `pad0`–`pad9`, `pad.`, `pad+`, `pad-`, `pad*`, `pad/`, `pad=`, `padenter`, `padclear`
     * - **Modifiers**: `cmd`, `rightcmd`, `shift`, `ctrl`, `alt`, `rightshift`, `rightalt`, `rightctrl`, `fn`, `capslock`
     * - **Control**: `return`, `tab`, `space`, `delete`, `forwarddelete`, `escape`, `help`
     * - **Media**: `volup`, `voldown`, `mute`
     * - **JIS**: `yen`, `underscore`, `pad,`, `eisu`, `kana`
     */
    const map: Record<string, number>;

    /**
     * A mapping from macOS virtual key codes to key names, following the current keyboard layout.
     *
     * The reverse of `map`. Each key code maps to its fixed name if it has one (e.g. `return`,
     * `f1`), otherwise to the character the current layout types on it. Key codes with neither
     * are absent. JavaScript object keys are strings, so `names[36]` and `names["36"]` are the same.
     */
    const names: Record<string, string>;

}

/**
 * An event name for `hs.keycodes.on()`, `hs.keycodes.off()` and `hs.keycodes.once()`
 *
 * - `"change"`: The keyboard input source changed
 */
type HSKeycodesEvent = "change";

/**
 * Retrieve information about the user's Language & Region settings, and respond to changes.
 *
 * Locales encapsulate linguistic, cultural, and technological conventions — things like the
 * symbol used for a decimal separator, or the way dates and calendars are formatted.
 *
 * ## Reading locale information
 *
 * ```js
 * console.log("Current locale: " + hs.locale.current())
 * const info = hs.locale.details()
 * console.log("Uses metric: " + info.usesMetricSystem)
 * ```
 *
 * ## Watching for changes
 *
 * ```js
 * hs.locale.on('change', () => {
 *     console.log("Locale settings changed: " + JSON.stringify(hs.locale.details()))
 * })
 * ```
 */
declare namespace hs.locale {
    /**
     * Returns the identifiers for all locales available on the system.
     * @returns An array of locale identifier strings (e.g. `["en_US", "de_CH", "ja_JP"]`).
     */
    function availableLocales(): string[];

    /**
     * Returns the user's currently selected locale identifier.
     * @returns The identifier of the user's currently selected locale (e.g. `"en_US"`).
     */
    function current(): string;

    /**
     * Returns the user's preferred languages, in priority order.
     * @returns An array of language identifier strings, most preferred first.
     */
    function preferredLanguages(): string[];

    /**
     * Returns detailed information about the current or a specified locale.
     * @param identifier A locale identifier from `availableLocales()`. If omitted, the user's currently selected locale is used.
     * @returns An object describing the locale. The optional fields are present only where the locale has them
     */
    function details(identifier?: string | null): {
        /** The locale's identifier, e.g. `"de_CH"` */
        identifier: string;
        /** e.g. `"de"` */
        languageCode?: string;
        /** e.g. `"CH"` */
        countryCode?: string;
        /** e.g. `"Latn"` */
        scriptCode?: string;
        variantCode?: string;
        /** e.g. `"CHF"` */
        currencyCode?: string;
        currencySymbol?: string;
        decimalSeparator?: string;
        groupingSeparator?: string;
        collationIdentifier: string;
        measurementSystem: "metric" | "us" | "uk";
        usesMetricSystem: boolean;
        /** e.g. `"Celsius"` */
        temperatureUnit?: string;
        timeFormatIs24Hour: boolean;
        quotationBeginDelimiter?: string;
        quotationEndDelimiter?: string;
        alternateQuotationBeginDelimiter?: string;
        alternateQuotationEndDelimiter?: string;
        /** The locale's calendar */
        calendar: {
            /** e.g. `"gregorian"` */
            identifier: string;
            /** The first day of the week, where `1` is Sunday */
            firstWeekday: number;
            minimumDaysInFirstWeek: number;
            amSymbol: string;
            pmSymbol: string;
            eraSymbols: string[];
            longEraSymbols: string[];
            monthSymbols: string[];
            shortMonthSymbols: string[];
            standaloneMonthSymbols: string[];
            shortStandaloneMonthSymbols: string[];
            veryShortMonthSymbols: string[];
            veryShortStandaloneMonthSymbols: string[];
            quarterSymbols: string[];
            shortQuarterSymbols: string[];
            standaloneQuarterSymbols: string[];
            shortStandaloneQuarterSymbols: string[];
            weekdaySymbols: string[];
            shortWeekdaySymbols: string[];
            standaloneWeekdaySymbols: string[];
            shortStandaloneWeekdaySymbols: string[];
            veryShortWeekdaySymbols: string[];
            veryShortStandaloneWeekdaySymbols: string[];
        };
    };

    /**
     * Returns the localized display name for a locale identifier.
     * @param localeCode The locale identifier to look up (e.g. `"de_CH"`). Must be one of the strings returned by `availableLocales()`.
     * @param baseLocaleCode The locale to display the name in. If omitted, the user's currently selected locale is used. Must be one of the strings returned by `availableLocales()`.
     * @returns A dictionary with `name` (e.g. `"German"`) and `nameWithDialect` (e.g. `"German (Switzerland)"`), or `null` if either locale code is invalid.
     */
    function localizedName(localeCode: string, baseLocaleCode?: string | null): Record<string, string> | null;

    /**
     * Register a listener that fires whenever any of the user's locale settings change.
     * Read `current()` or `details()` inside the listener to inspect the new state.
     * @param event The event to listen for (the only event this module emits)
     * @param listener Called with no arguments when locale settings change
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSLocaleEvent, listener: () => void): void;

    /**
     * Remove a previously registered locale change listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSLocaleEvent, listener: () => void): void;

    /**
     * Register a listener that fires at most once, the next time locale settings change.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSLocaleEvent, listener: () => void): void;

}

/**
 * An event name for `hs.locale.on()`, `hs.locale.off()` and `hs.locale.once()`
 *
 * - `"change"`: Any of the user's locale settings changed
 */
type HSLocaleEvent = "change";

/**
 * Determine the Mac's location via macOS Location Services.
 *
 * Location data is obtained through WiFi network scanning and, where available, GPS
 * hardware. User permission is required — call `hs.permissions.requestLocation()`
 * before using any tracking features.
 *
 * The module exposes a `geocoder` sub-object for forward/reverse geocoding without
 * requiring Location Services.
 *
 * Locations are `HSLocation` objects.
 */
declare namespace hs.location {
    /**
     * Geocodes an address string into an array of places.
     *
     * Returns a Promise that resolves with an array of `HSPlacemark` objects
     * (sorted by relevance) or rejects with an error message.
     * @param address a free-form address string in any locale
     * @returns a Promise resolving to the places found
     */
    function lookupAddress(address: string): Promise<HSPlacemark[]>;

    /**
     * Reverse-geocodes a location into an array of places.
     *
     * Returns a Promise that resolves with matching placemarks or rejects with
     * an error.
     * @param locationTable The location to look up, such as an `HSLocation`
     * @returns a Promise resolving to the places found
     */
    function lookupLocation(locationTable: {latitude: number, longitude: number}): Promise<HSPlacemark[]>;

    /**
     * Returns true if Location Services are enabled system-wide.
     * @returns true if enabled, false otherwise
     */
    function servicesEnabled(): boolean;

    /**
     * Returns the app's current Location Services authorization status as a string.
     * @returns `"authorized"`, `"denied"`, `"restricted"`, or `"notDetermined"`
     */
    function authorizationStatus(): string;

    /**
     * Returns the most recently cached location, or null.
     *
     * Activates Location Services if not already running. The cache is updated
     * periodically while any watcher is running.
     * @returns The location, or null if no cached location is available
     */
    function get(): HSLocation | null;

    /**
     * Calculates the straight-line distance in metres between two locations.
     *
     * Does not require Location Services.
     * @param from The first location, such as an `HSLocation`
     * @param to The second location, such as an `HSLocation`
     * @returns distance in metres, or `-1` if either table is invalid
     */
    function distance(from: {latitude: number, longitude: number}, to: {latitude: number, longitude: number}): number;

    /**
     * Returns the time of sunrise for the given coordinates and date, or null if the sun does not rise on that date (polar night).
     * @param latitude degrees north (positive) or south (negative)
     * @param longitude degrees east (positive) or west (negative)
     * @param date the date to calculate for; pass null or omit to use today
     * @returns A Date object representing the time of sunrise, or null
     */
    function sunrise(latitude: number, longitude: number, date?: Date | null): Date | null;

    /**
     * Returns the time of sunset for the given coordinates and date, or null if the sun does not set on that date (midnight sun).
     * @param latitude degrees north (positive) or south (negative)
     * @param longitude degrees east (positive) or west (negative)
     * @param date the date to calculate for; pass null or omit to use today
     * @returns A Date object representing the time of sunset, or null
     */
    function sunset(latitude: number, longitude: number, date?: Date | null): Date | null;

    /**
     * Creates a new location watcher object. Call `.start()` on it to begin
     * receiving updates. The watcher is automatically stopped when the module
     * shuts down.
     * @returns an HSLocationWatcher
     */
    function addWatcher(): HSLocationWatcher;

    /**
     * Removes a previously created watcher and stops it if running.
     * @param watcher the watcher returned by `addWatcher()`
     */
    function removeWatcher(watcher: HSLocationWatcher): void;

}

/**
 * An independent location tracking object.
 *
 * Create via `hs.location.addWatcher()`. Call `start()` to begin receiving
 * updates, and set a callback to handle them.
 *
 * The callback receives `(event, data)`:
 *
 * | Event | Data |
 * |-------|------|
 * | `"location"` | an `HSLocation` |
 * | `"error"` | an error message string |
 * | `"authorizationChanged"` | the new status string (`"authorized"`, `"denied"`, `"restricted"`, `"notDetermined"`) |
 */
declare class HSLocationWatcher {
    /**
     * Starts location updates. The callback must be set first.
     * @remarks A started watcher, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns self, for chaining
     */
    start(): HSLocationWatcher;

    /**
     * Stops location updates.
     * @returns self, for chaining
     */
    stop(): HSLocationWatcher;

    /**
     * Sets the callback function invoked when location events occur.
     * @param fn Called with the event name and associated data: an `HSLocation` for `"location"`, otherwise a string; see the type documentation
     * @returns self, for chaining
     */
    setCallback(fn: (event: "location" | "error" | "authorizationChanged", data: HSLocation | string) => void): HSLocationWatcher;

    /**
     * Returns the most recently received location, or null if none yet.
     * @returns The location, or null
     */
    location(): HSLocation | null;

    /**
     * The unique identifier assigned to this watcher.
     */
    readonly identifier: string;

    /**
     * The minimum distance in metres the device must move before a new update
     * is delivered. Defaults to `kCLDistanceFilterNone` (all movements reported).
     */
    distanceFilter: number;

}

/**
 * A place found by geocoding (a "placemarkTable" in Hammerspoon 1). Fields other than `location` are absent if they're not relevant
 */
interface HSPlacemark {
    /** Place name */
    name?: string;
    /** Full formatted address (e.g. "1 Apple Park Way, Cupertino, CA 95014, United States") */
    fullAddress?: string;
    /** Abbreviated address (e.g. "Cupertino, CA") */
    shortAddress?: string;
    /** City */
    locality?: string;
    /** Country name */
    country?: string;
    /** ISO country code */
    countryCode?: string;
    /** Where the place is */
    location: HSLocation;
}

/**
 * A location, as Location Services reported it (a "locationTable" in Hammerspoon 1)
 */
interface HSLocation {
    /** Degrees north (positive) or south (negative) */
    latitude: number;
    /** Degrees east (positive) or west (negative) */
    longitude: number;
    /** Metres above sea level (`0` if unknown) */
    altitude: number;
    /** Uncertainty radius in metres (`-1` if invalid) */
    horizontalAccuracy: number;
    /** Altitude accuracy in metres (`-1` if invalid) */
    verticalAccuracy: number;
    /** Direction of travel in degrees (`-1` if invalid) */
    course: number;
    /** Metres per second (`-1` if invalid) */
    speed: number;
    /** When the location was determined, in seconds since the Unix epoch */
    timestamp: number;
}

/**
 * Module for creating and managing macOS system menu bar items.
 *
 * Menu bar items appear in the right side of the macOS menu bar (alongside the clock, Wi-Fi icon, etc.).
 * Each item can display a title, an icon, or both, and can open a menu or invoke a callback when clicked.
 *
 * ## Creating a simple title item
 *
 * ```js
 * const item = hs.menubar.create()
 * item.title = "Hello"
 * item.setClickCallback(() => console.log("clicked!"))
 * ```
 *
 * ## Creating an icon item with a static menu
 *
 * ```js
 * const item = hs.menubar.create()
 * item.setIcon(HSImage.fromSymbol("star.fill"))
 * item.setTooltip("My automation")
 * item.setMenu([
 *     { title: "Reload config", fn: () => hs.reload() },
 *     { title: "-" },
 *     { title: "Remove from menubar", fn: () => item.hide() }
 * ])
 * ```
 *
 * ## Creating an item with a dynamic menu
 *
 * ```js
 * const item = hs.menubar.create()
 * item.title = "Dynamic"
 * item.setMenu(() => [
 *     { title: "Time: " + new Date().toLocaleTimeString() },
 *     { title: "-" },
 *     { title: "Remove from menubar", fn: () => item.hide() }
 * ])
 * ```
 *
 * ## Keeping an item where the user put it
 *
 * Give an item an autosave name, and macOS remembers where the user ⌘-dragged it to, across reloads and restarts.
 *
 * ```js
 * const item = hs.menubar.create(false, "MySpoon")
 * item.title = "Hello"
 * ```
 */
declare namespace hs.menubar {
    /**
     * Create a new menu bar item
     * @remarks A visible item stays in the menu bar, with its callbacks, until it's hidden or destroyed, even if you don't keep a reference to it
     * @param hidden Pass true to create the item hidden (not shown in the menu bar). Defaults to false (immediately visible).
     * @param autosaveName A name that macOS saves the item's position under, so that it's restored after a reload or restart. Use a different name for each item, such as your Spoon's name. Without one, the position may be lost or given to another item, as macOS names items by the order they're created in
     * @returns A new HSMenuBarItem
     */
    function create(hidden?: boolean, autosaveName?: string | null): HSMenuBarItem;

}

/**
 * Object representing a macOS system menu bar item.
 * Create instances with `hs.menubar.create()`.
 */
declare class HSMenuBarItem {
    /**
     * Set the icon displayed in the menu bar
     * @param image An HSImage object, or null to remove the icon
     */
    setIcon(image: HSImage | null): void;

    /**
     * Set the tooltip shown when hovering over the menu bar item
     * @param tooltip Tooltip text, or null to remove the tooltip
     */
    setTooltip(tooltip: string | null): void;

    /**
     * Set a callback invoked when the item is clicked with any mouse button (only fires when no menu is set).
     *
     * The callback receives two arguments:
     * - `button` (string): `"left"`, `"right"` or `"middle"`, or `"buttonN"` for other buttons, numbered
     *   from 1 (so a mouse's fourth and fifth buttons are `"button4"` and `"button5"`). A Ctrl-click, the
     *   standard macOS secondary click, is reported as `"right"` (and `modifiers` still includes `"ctrl"`).
     * - `modifiers` (string[]): The modifier keys held during the click, in the same form as
     *   `hs.eventtap.currentModifiers()` (e.g. `["cmd", "leftCmd"]`).
     *
     * To offer a menu alongside a click action, leave the menu unset and call `popUpMenu()` from this callback.
     * @param fn A function to call on click, or null to remove the callback
     */
    setClickCallback(fn: ((button: string, modifiers: string[]) => void) | null): void;

    /**
     * Set the menu for this item. Pass an array of menu item objects for a static menu,
     * or a function that returns an array for a dynamic menu populated each time it opens.
     * The function receives one argument: the modifier keys held when the menu opened, in the same form as
     * `hs.eventtap.currentModifiers()`.
     *
     * While a menu is set, clicking the item opens the menu and the click callback is not called.
     *
     * The menu items are `HSMenuItem` objects. An item's `shortcut` is shown at the right-hand side of the
     * item, either as a string of modifier symbols (`⌘` `⇧` `⌥` `⌃`) followed by one key, as the menu shows it
     * (`"⌘T"`, `"⇧⌘N"`, or just `"F"` for no modifiers), or as an object with the modifiers and key spelled out
     * (`{ mods: ["cmd", "shift"], key: "n" }`; leave out `mods` for no modifiers). The key can be a character,
     * a key name such as `"return"`, `"delete"`, `"left"` or `"f5"`, or the symbol a menu draws for it such as
     * `↩`, `⌫`, `⎋` or `←` (`"⌘⌫"`). Modifier and key names are the same as for `hs.hotkey.bind()`.
     *
     * **A menu shortcut is not a system-wide hotkey.** Pressing it chooses the item only while the menu is
     * open; while the menu is closed it does nothing. To run something from anywhere with a key combination,
     * also bind it with `hs.hotkey.bind()`.
     * @param menuOrFn Array of menu items, a function returning such an array, or null to remove the menu
     */
    setMenu(menuOrFn: HSMenuItem[] | ((modifiers: string[]) => HSMenuItem[]) | null): void;

    /**
     * Immediately open a menu below this item, independently of any menu set with `setMenu()`.
     *
     * This is intended to be called from a click callback, so that a single item can perform an action on one
     * kind of click and offer a menu on another. The menu item objects are the same as for `setMenu()`.
     * If the item is hidden, the menu opens at the mouse pointer instead.
     * @param entries The menu's items
     */
    popUpMenu(entries: HSMenuItem[]): void;

    /**
     * Remove this item from the menu bar. It can be shown again with show() while you keep a reference to it.
     */
    hide(): void;

    /**
     * Show this item in the menu bar.
     * @remarks A visible item, and its callbacks, stay in the menu bar until it's hidden or destroyed, even if you don't keep a reference to it
     */
    show(): void;

    /**
     * Check if this item is currently visible in the menu bar.
     * @returns true if the item is visible in the menu bar
     */
    isVisible(): boolean;

    /**
     * Permanently remove this item from the menu bar and release all resources.
     *
     * After calling `destroy()`, the item is no longer usable.
     * This is called automatically on `hs.reload()`. Use `hide()` instead
     * if you only want to temporarily remove the item without freeing it.
     */
    destroy(): void;

    /**
     * Get or set the menu item's title.
     */
    title: string | null;

    /**
     * Get or set the colour of the menu item's title text, or null to use the menu bar's standard text colour.
     */
    titleColor: HSColor | null;

}

/**
 * A keyboard shortcut spelled out, for the `shortcut` of a menu item. Modifier and key names are the same as for `hs.hotkey.bind()`
 */
interface HSMenuShortcut {
    /** The modifier keys, e.g. `["cmd", "shift"]`. Leave out for no modifiers */
    mods?: string[];
    /** The key: a numeric virtual key code, a character, a key name such as `"return"`, `"delete"`, `"left"` or `"f5"`, or the symbol a menu draws for it such as `"↩"` */
    key: string | number;
}

/**
 * An item in a menu built from JavaScript, for `HSMenuBarItem.setMenu()`, `HSMenuBarItem.popUpMenu()` and `hs.dockicon.setMenu()`
 */
interface HSMenuItem {
    /** The item's label. Use `"-"` for a separator line */
    title: string;
    /** Called when the item is chosen */
    fn?: () => void;
    /** If true, a checkmark is shown next to the item */
    checked?: boolean;
    /** If true, the item is greyed out and cannot be chosen */
    disabled?: boolean;
    /** Shown when hovering over the item */
    tooltip?: string;
    /** The colour of the item's title, as an `HSColor` or a hex string */
    color?: HSColor | string;
    /** An icon shown to the left of the title */
    icon?: HSImage;
    /** The items of a submenu */
    menu?: HSMenuItem[];
    /** A keyboard shortcut shown at the right-hand side of the item: a string of modifier symbols (`⌘` `⇧` `⌥` `⌃`) followed by one key, as the menu shows it (`"⇧⌘N"`, or just `"F"` for no modifiers), or the modifiers and key spelled out. It only works while the menu is open */
    shortcut?: string | HSMenuShortcut;
}

/**
 * A module for enumerating, watching, and communicating with MIDI devices.
 * IMPORTANT NOTE: This module has not had very much real-world testing yet. Please report positive or
 * negative feedback via GitHub Issues.
 */
declare namespace hs.midi {
    /**
     * Returns the names of all currently connected (online) physical MIDI devices.
     * @returns An array of device name strings
     */
    function devices(): string[];

    /**
     * Returns the names of all available MIDI sources. This includes endpoints published
     * by other apps (e.g. virtual instruments) as well as each individual port of a device
     * (e.g. each IAC Driver bus, or each port of a multi-port MIDI interface), so a single
     * port can be opened with `virtualSourceNamed()`.
     * @returns An array of source name strings
     */
    function virtualSources(): string[];

    /**
     * Sets or removes a callback fired whenever the set of connected MIDI devices
     * or virtual sources changes.
     *
     * The callback receives two arguments: the current result of `devices()` and the
     * current result of `virtualSources()`.
     * @param fn The function to call on any MIDI setup change, or `null` to remove it
     */
    function deviceCallback(fn: ((devices: string[], virtualSources: string[]) => void) | null): void;

    /**
     * Creates an `hs.midi` object for a physical device.
     *
     * For a device with several ports, the callback receives messages from the device's
     * first source, and `sendCommand()` sends to its first destination. `sendSysex()` and
     * `identityRequest()` send to every destination on the device. To use a specific
     * port, open it by name with `virtualSourceNamed()`.
     *
     * `new`/`alloc`/`copy`-prefixed method names, which have special meaning under
     * Objective-C's ARC ownership conventions.
     * @param deviceName The name of the device, as returned by `devices()`
     * @returns An `HSMIDIDevice` object, or `nil` if no device has that name
     */
    function deviceNamed(deviceName: string): HSMIDIDevice | null;

    /**
     * Creates an `hs.midi` object for a single MIDI source, such as one port of a
     * multi-port device. Messages sent with `sendCommand()`, `sendSysex()` and
     * `identityRequest()` go to the destination with the same name, if there is one.
     *
     * the same ARC-related reason as `deviceNamed()`.
     * @param virtualSourceName The name of the virtual source, as returned by `virtualSources()`
     * @returns An `HSMIDIDevice` object, or `nil` if no virtual source has that name
     */
    function virtualSourceNamed(virtualSourceName: string): HSMIDIDevice | null;

    /**
     * A table mapping each MIDI command type name to a stable numeric identifier.
     */
    const commandTypes: Record<string, number>;

}

/**
 * A MIDI device or virtual source, created via `hs.midi.deviceNamed()` or
 * `hs.midi.virtualSourceNamed()`.
 */
declare class HSMIDIDevice {
    /**
     * Sets or removes the callback fired when a MIDI message is received.
     *
     * The callback receives five arguments: this device object, the device's name,
     * the command type as a string (e.g. `"noteOn"`, `"controlChange"`,
     * `"systemExclusive"` — see `hs.midi.commandTypes` for the full set), a
     * human-readable description, and a metadata table of command-specific fields.
     *
     * when released, but some send `noteOn` with `velocity` 0 instead of `noteOff`.
     * @remarks A device with a callback, and the callback, stay alive until the callback is removed or the device is destroyed, even if you don't keep a reference to it
     * @param fn The function to call on each received message, or `null` to remove it
     * @returns This device object, for chaining
     */
    setCallback(fn: ((device: HSMIDIDevice, deviceName: string, commandType: string, description: string, metadata: object) => void) | null): HSMIDIDevice;

    /**
     * Sends a MIDI command to the device.
     *
     * Supported `commandType` values and their `metadata` fields:
     * - `noteOn`, `noteOff`: `note` (0-127), `velocity` (0-127), `channel` (0-15)
     * - `polyphonicKeyPressure`: `note` (0-127), `pressure` (0-127), `channel` (0-15)
     * - `controlChange`: `controllerNumber` (0-127), `controllerValue` (0-127), `channel` (0-15)
     * - `programChange`: `programNumber` (0-127), `channel` (0-15)
     * - `channelPressure`: `pressure` (0-127), `channel` (0-15)
     * - `pitchWheelChange`: `pitchChange` (0-16383, center `8192`), `channel` (0-15)
     * @param commandType The command type string
     * @param metadata A table of command-specific fields
     * @returns `true` if the command was sent, `false` if the device has no destination (e.g. a source with no destination of the same name) or `commandType`/`metadata` was invalid
     */
    sendCommand(commandType: string, metadata: object): boolean;

    /**
     * Sends a System Exclusive command to the device. For a device with several ports,
     * the command is sent to every port.
     * @param command A hex string (whitespace ignored), e.g. `"F0 7E 7F 06 01 F7"`
     */
    sendSysex(command: string): void;

    /**
     * Sends a MIDI Identity Request. The device's reply, if any, arrives via the
     * callback set with `setCallback()` as a `systemExclusive` message.
     */
    identityRequest(): void;

    /**
     * Stops receiving from and releases all resources held by this device object.
     * Called automatically when Hammerspoon reloads.
     */
    destroy(): void;

    /**
     * Returns a plain object describing this device, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the values of the device's properties of the same names
     */
    toJSON(): {name: string, displayName: string, manufacturer: string, model: string, isOnline: boolean, isVirtual: boolean};

    /**
     * A unique identifier for this device object.
     */
    readonly identifier: string;

    /**
     * The device's raw name.
     */
    readonly name: string;

    /**
     * The device's user-facing display name. Falls back to `name` if unavailable.
     */
    readonly displayName: string;

    /**
     * The device's manufacturer name, or an empty string if unavailable.
     */
    readonly manufacturer: string;

    /**
     * The device's model name, or an empty string if unavailable.
     */
    readonly model: string;

    /**
     * Whether the device is currently online (connected).
     */
    readonly isOnline: boolean;

    /**
     * Whether this object was created for a single source via `hs.midi.virtualSourceNamed()`,
     * rather than for a whole device via `hs.midi.deviceNamed()`.
     */
    readonly isVirtual: boolean;

}

/**
 * Control and inspect the mouse pointer and attached mouse devices.
 *
 * ## Position
 *
 * All coordinates use **Hammerspoon screen coordinates**: `(0, 0)` is at the top-left
 * of the primary display and `y` increases downward.
 *
 * ```js
 * const pos = hs.mouse.absolutePosition()
 * console.log("Mouse at " + pos.x + ", " + pos.y)
 *
 * hs.mouse.setAbsolutePosition(100, 200)
 * ```
 *
 * ## Device info
 *
 * ```js
 * console.log("Mice: " + hs.mouse.count())
 * hs.mouse.names().forEach(n => console.log(n))
 * ```
 *
 * ## Cursor
 *
 * ```js
 * console.log(hs.mouse.currentCursorType())   // e.g. "arrow"
 * console.log(hs.mouse.scrollDirection())      // "natural" or "normal"
 * ```
 */
declare namespace hs.mouse {
    /**
     * Returns the current mouse pointer position in Hammerspoon screen coordinates.
     *
     * Hammerspoon coordinates have `(0, 0)` at the top-left of the primary display,
     * with `y` increasing downward.
     * @returns An object with `x` and `y` number properties.
     */
    function absolutePosition(): Record<string, number>;

    /**
     * Moves the mouse pointer to the specified absolute position in Hammerspoon screen coordinates.
     * @param x Horizontal position; `0` is the left edge of the primary display.
     * @param y Vertical position; `0` is the top edge of the primary display.
     */
    function setAbsolutePosition(x: number, y: number): void;

    /**
     * Returns the mouse pointer position relative to the screen it is currently on.
     *
     * The returned coordinates have `(0, 0)` at the top-left corner of the screen
     * that the cursor is on.
     * @returns An object with `x` and `y` number properties, or `null` if no screen can be determined.
     */
    function getRelativePosition(): Record<string, number> | null;

    /**
     * Moves the mouse pointer to a position relative to the screen it is currently on.
     * @param x Horizontal offset from the current screen's left edge.
     * @param y Vertical offset from the current screen's top edge.
     */
    function setRelativePosition(x: number, y: number): void;

    /**
     * Returns the screen that the mouse pointer is currently on.
     * @returns An HSScreen object for the display containing the cursor, or `null` if none can be determined.
     */
    function getCurrentScreen(): HSScreen | null;

    /**
     * Returns the number of mouse devices currently attached to the system.
     * @param includeInternal When `true`, built-in pointing devices (e.g. the MacBook built-in trackpad) are included. Defaults to `false`.
     * @returns The number of attached mouse devices.
     */
    function count(includeInternal?: boolean): number;

    /**
     * Returns the product names of all mouse devices currently attached to the system.
     * @param includeInternal When `true`, built-in pointing devices are included. Defaults to `false`.
     * @returns An array of product name strings.
     */
    function names(includeInternal?: boolean): string[];

    /**
     * Returns the current mouse tracking speed (acceleration level).
     *
     * Values range from `-1.0` (system default, acceleration disabled) to `3.0` (maximum acceleration).
     * Returns `-1.0` if the value cannot be read.
     * @returns The current tracking speed as a number.
     */
    function trackingSpeed(): number;

    /**
     * Sets the mouse tracking speed (acceleration level).
     *
     * The change takes effect immediately for the current login session and is also persisted
     * to preferences so it survives a restart. Values outside the valid range or non-finite
     * values are rejected with a warning and no change is made.
     * @param speed Desired tracking speed in the range `-1.0` to `3.0`.
     */
    function setTrackingSpeed(speed: number): void;

    /**
     * Returns the current scroll wheel direction setting.
     * @returns `"natural"` if content scrolls in the same direction as the finger/wheel movement (macOS default), or `"normal"` for the traditional direction.
     */
    function scrollDirection(): string;

    /**
     * Returns the name of the cursor type currently set by this application.
     * @remarks This reflects the cursor set by the Hammerspoon process. If another application
     * @returns A string such as `"arrow"`, `"iBeam"`, `"crosshair"`, `"pointingHand"`, `"openHand"`, `"closedHand"`, `"resizeLeft"`, `"resizeRight"`, `"resizeLeftRight"`, `"resizeUp"`, `"resizeDown"`, `"resizeUpDown"`, `"operationNotAllowed"`, `"dragLink"`, `"dragCopy"`, `"contextualMenu"`, `"iBeamCursorForVerticalLayout"`, or `"unknown"`.
     */
    function currentCursorType(): string;

}

/**
 * Connect to MQTT brokers to publish messages and subscribe to topics.
 *
 * MQTT is a lightweight publish/subscribe protocol, widely used for home automation (e.g. Home
 * Assistant, Zigbee2MQTT, Tasmota) and IoT devices. Create a client with `create()`, then
 * `connect()` it, and listen for messages with its `on()` method.
 *
 * Both MQTT 3.1.1 and MQTT 5 brokers are supported, over plain TCP, TLS, and WebSockets.
 *
 * **Note:** this module is new and has not yet been well tested. It has only been tested against a
 * simple MQTT 3.1.1 test broker, not against real brokers, MQTT 5, TLS or WebSockets. Please report
 * any problems you find.
 */
declare namespace hs.mqtt {
    /**
     * Creates an MQTT client. The client doesn't connect until you call its `connect()` method.
     *
     * The `server` is either a host name, or a URL whose scheme chooses the transport:
     * `mqtt://` (TCP, port 1883), `mqtts://` (TLS, port 8883), `ws://` (WebSocket, port 80) or
     * `wss://` (WebSocket over TLS, port 443). A URL may include a port, a username and password
     * (`mqtt://user:pass@host`), and for WebSockets a path (defaults to `/mqtt`).
     * @param server The broker's host name or URL
     * @param options Connection options, which override anything given in the URL
     * @returns A new `HSMQTTClient`, or `null` if the server or options are invalid (the reason is logged to the Console)
     */
    function create(server: string, options?: {
        /** The broker's port */
        port?: number;
        /** The MQTT client identifier. Defaults to `"hammerspoon-"` followed by eight random characters. Brokers disconnect an existing client when another connects with the same identifier */
        clientID?: string;
        /** The username for the broker */
        username?: string;
        /** The password for the broker */
        password?: string;
        /** `true` to connect with TLS */
        tls?: boolean;
        /** `true` to connect over a WebSocket */
        websocket?: boolean;
        /** The WebSocket's path. Defaults to `/mqtt` */
        websocketPath?: string;
        /** The MQTT version. Defaults to `"3.1.1"` */
        version?: "3.1.1" | "5";
        /** Seconds between keep-alive pings. Defaults to `60` */
        keepAlive?: number;
        /** Seconds to wait for the broker to accept the connection. Defaults to `10` */
        connectTimeout?: number;
        /** Seconds to wait for the broker to acknowledge a `subscribe()`, an `unsubscribe()`, or a `publish()` with QoS 1 or 2, before its Promise rejects. Defaults to `5` */
        timeout?: number;
        /** `false` to ask the broker to keep the client's subscriptions and queued messages while it's disconnected. Defaults to `true` */
        cleanSession?: boolean;
        /** A message the broker publishes if the client disconnects without calling `disconnect()` */
        will?: {
            /** The topic to publish it to */
            topic: string;
            /** The message. Defaults to an empty one */
            payload?: string;
            /** Its quality of service. Defaults to `0` */
            qos?: 0 | 1 | 2;
            /** `true` for the broker to retain it. Defaults to `false` */
            retain?: boolean;
        };
        /** Seconds to wait before trying to reconnect when the connection is lost, retrying until `disconnect()` is called. While the network is unavailable, the client waits for it to return instead. Defaults to `0`, which doesn't reconnect */
        reconnectInterval?: number;
        /** The CA certificate to trust for the broker instead of the system's, e.g. for a self-signed certificate: the path of a DER or PEM file, or `"keychain:<name>"` for the certificates stored with `hs.keychain.importCertificate()` under that name (or else those with that name in your login keychain). Without it, the broker's certificate must be trusted by macOS, which includes CA certificates you've added to your keychain and marked as trusted */
        caCertificate?: string;
        /** A certificate and private key to identify the client: the path of a PKCS#12 (.p12) file, or `"keychain:<name>"` for the identity stored with `hs.keychain.importIdentity()` under that name (or else the one in your login keychain whose certificate has that name) */
        clientCertificate?: string;
        /** The password for a `clientCertificate` file */
        clientCertificatePassword?: string;
        /** `true` to accept any certificate from the broker. This makes the connection insecure, so use `caCertificate` instead if you can */
        allowUntrustedCertificates?: boolean;
    } | null): HSMQTTClient | null;

}

/**
 * A connection to an MQTT broker, created by `hs.mqtt.create()`.
 *
 * The client does nothing until you call `connect()`. Messages for the topics you `subscribe()`
 * to arrive as `"message"` events (see `on()`).
 *
 * A connected client keeps working after you drop your reference to it, until you call
 * `disconnect()` or `destroy()`, or Hammerspoon reloads its configuration. So does a client
 * with listeners registered by `on()`.
 */
declare class HSMQTTClient {
    /**
     * Connects to the broker.
     * @returns A Promise resolving once the broker has accepted the connection, to `true` if the broker resumed a previous session for this client (see the `cleanSession` option), or `false` if it started a new one
     */
    connect(): Promise<boolean>;

    /**
     * Disconnects from the broker. This also stops a client that is reconnecting from trying again.
     * @returns A Promise resolving once the client has disconnected
     */
    disconnect(): Promise<void>;

    /**
     * Publishes a message.
     * @param topic The topic to publish to
     * @param payload The message, sent as UTF-8. Use `JSON.stringify()` to send an object
     * @param options The QoS level to send the message with (default `0`), and whether the broker should keep it as the topic's retained message (default `false`)
     * @returns A Promise resolving once the message has been sent (QoS 0) or the broker has acknowledged it (QoS 1 and 2)
     */
    publish(topic: string, payload: string, options?: {qos?: 0 | 1 | 2, retain?: boolean}): Promise<void>;

    /**
     * Subscribes to a topic filter, so messages published to matching topics arrive as `"message"` events.
     * @param topicFilter The topic, which may contain the wildcards `+` (one level) and `#` (all remaining levels)
     * @param qos The highest QoS level to receive messages with. Defaults to `0`
     * @returns A Promise resolving to the QoS level the broker granted, which may be lower than requested. It rejects if the broker refuses the subscription
     */
    subscribe(topicFilter: string, qos?: 0 | 1 | 2): Promise<number>;

    /**
     * Unsubscribes from a topic filter.
     * @param topicFilter The topic filter originally passed to `subscribe()`
     * @returns A Promise resolving once the broker has acknowledged the request
     */
    unsubscribe(topicFilter: string): Promise<void>;

    /**
     * Register a listener for this client's events.
     *
     * Listeners receive:
     *  - `"connected"`: `()`, each time the client connects, including when it reconnects by itself
     *  - `"disconnected"`: `(reason)`, `null` when you called `disconnect()`, otherwise a description of why the connection was lost
     *  - `"message"`: `(message)`, an object with the message's `topic`, its `payload` decoded as UTF-8, its raw `bytes` (a Uint8Array), its `qos`, and whether it is `retain`ed and a `duplicate`
     *
     * A client with listeners stays alive until you remove them or call `destroy()`.
     * @param event The event to listen for
     * @param listener Called when the event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(event: HSMQTTClientEvent, listener: (arg?: string | null | {topic: string, payload: string, bytes: Uint8Array, qos: number, retain: boolean, duplicate: boolean}) => void): void;

    /**
     * Remove a previously registered listener for this client's events.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    off(event: HSMQTTClientEvent, listener: (...args: any[]) => any): void;

    /**
     * Register a listener that fires at most once for one of this client's events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(event: HSMQTTClientEvent, listener: (arg?: string | null | {topic: string, payload: string, bytes: Uint8Array, qos: number, retain: boolean, duplicate: boolean}) => void): void;

    /**
     * Disconnects from the broker, removes all listeners and releases the client. It can't be used again afterwards. Called automatically when Hammerspoon reloads its configuration.
     */
    destroy(): void;

    /**
     * The unique identifier of this client object.
     */
    readonly identifier: string;

    /**
     * The MQTT client identifier sent to the broker. Unless you chose one with the `clientID` option, it is `"hammerspoon-"` followed by eight random characters.
     */
    readonly clientID: string;

    /**
     * The host name of the broker.
     */
    readonly host: string;

    /**
     * The port of the broker.
     */
    readonly port: number;

    /**
     * The client's connection state: `"disconnected"`, `"connecting"`, `"connected"`, `"reconnecting"` (the connection was lost and the client is trying to restore it, see the `reconnectInterval` option) or `"disconnecting"`.
     */
    readonly state: string;

    /**
     * Whether the client is connected to the broker.
     */
    readonly isConnected: boolean;

    /**
     * The topic filters this client has subscribed to, and the QoS level requested for each. These are restored automatically when the client reconnects.
     */
    readonly subscriptions: Record<string, number>;

}

/**
 * An event name for `HSMQTTClient.on()`, `HSMQTTClient.off()` and `HSMQTTClient.once()`
 *
 * - `"connected"`: The client connected to the broker, including when it reconnects by itself
 * - `"disconnected"`: The client's connection to the broker closed
 * - `"message"`: A message arrived on a topic the client subscribed to
 */
type HSMQTTClientEvent = "connected" | "disconnected" | "message";

/**
 * Module for inspecting network interfaces, resolving hostnames, and reading system configuration
 */
declare namespace hs.network {
    /**
     * Returns all network interfaces present on this system.
     * @returns The network interfaces
     */
    function interfaces(): {
        /** The interface's BSD name, e.g. `"en0"` */
        name: string;
        /** A human-readable label for the interface, e.g. `"Wi-Fi"` or `"Ethernet"`, if the system provides one */
        displayName?: string;
        /** Whether it's a loopback interface */
        isLoopback: boolean;
        /** Whether the interface is up */
        isUp: boolean;
        /** Whether the interface is running */
        isRunning: boolean;
    }[];

    /**
     * Returns the name of the primary network interface, i.e. the one currently providing the default route.
     * @returns The BSD interface name (e.g. `"en0"`), or `null` if no primary interface can be determined.
     */
    function primaryInterface(): string | null;

    /**
     * Returns all IP addresses assigned to this host.
     * @returns The addresses
     */
    function addresses(): ({
        /** The BSD name of the interface the address is on */
        interface: string;
        /** The address */
        address: string;
        /** The kind of address */
        family: "ipv4" | "ipv6";
    })[];

    /**
     * Returns all hostnames known for this Mac.
     * @returns An array of hostname strings (e.g. `["My-Mac.local"]`).
     */
    function hostnames(): string[];

    /**
     * Asynchronously resolves a hostname to its IP addresses using the system DNS resolver.
     *
     * Uses CFHost, which respects the system's network configuration including VPN routes and proxy settings.
     * @param hostname The hostname to resolve (e.g. `"example.com"` or `"localhost"`).
     * @param family The address family to query: `"ipv4"` for A records only, `"ipv6"` for AAAA records only, or `"both"` to return all addresses. Defaults to `"both"` when omitted.
     * @returns A Promise that resolves to an array of IP address strings, or rejects with an error message if the lookup fails.
     */
    function resolve(hostname: string, family?: string | null): Promise<string[]>;

    /**
     * Creates a reachability monitor for a specific IP address.
     *
     * Returns `null` if `address` is not a valid IPv4 or IPv6 address literal.
     * Under the hood this monitors general system connectivity (the same as `reachabilityInternet()`),
     * because `NWPathMonitor` does not support per-address targeting.
     * @param address An IPv4 or IPv6 address string (e.g. `"192.168.1.1"` or `"::1"`).
     * @returns A new `HSNetworkReachability` monitor, or `null` if the address is invalid.
     */
    function reachabilityForAddress(address: string): HSNetworkReachability | null;

    /**
     * Creates a reachability monitor for a source/destination IP address pair.
     *
     * Returns `null` if either address is not a valid IPv4 or IPv6 address literal.
     * Under the hood this monitors general system connectivity (the same as `reachabilityInternet()`),
     * because `NWPathMonitor` does not support per-address targeting.
     * @param localAddress An IPv4 or IPv6 source address string.
     * @param remoteAddress An IPv4 or IPv6 destination address string.
     * @returns A new `HSNetworkReachability` monitor, or `null` if either address is invalid.
     */
    function reachabilityForAddressPair(localAddress: string, remoteAddress: string): HSNetworkReachability | null;

    /**
     * Creates a reachability monitor for a given hostname.
     *
     * Returns `null` if `hostName` is empty.
     * Under the hood this monitors general system connectivity (the same as `reachabilityInternet()`),
     * because `NWPathMonitor` does not support per-hostname targeting.
     * @param hostName A hostname string (e.g. `"example.com"`).
     * @returns A new `HSNetworkReachability` monitor, or `null` if `hostName` is empty.
     */
    function reachabilityForHostName(hostName: string): HSNetworkReachability | null;

    /**
     * Creates a reachability monitor for general internet connectivity.
     *
     * This is the most common factory method. Use it when you want to know whether the
     * device currently has a working internet connection.
     * @returns A new `HSNetworkReachability` monitor.
     */
    function reachabilityInternet(): HSNetworkReachability;

    /**
     * Creates a reachability monitor for link-local connectivity.
     *
     * Link-local addresses cover the `169.254.x.x` (IPv4) and `fe80::/10` (IPv6) ranges
     * used for direct device-to-device communication without a router.
     * Under the hood this monitors general system connectivity (the same as `reachabilityInternet()`),
     * because `NWPathMonitor` does not distinguish link-local reachability.
     * @returns A new `HSNetworkReachability` monitor.
     */
    function reachabilityLinkLocal(): HSNetworkReachability;

    /**
     * Returns the contents of the macOS System Configuration dynamic store as a dictionary.
     *
     * The store holds live network configuration for the running system — interface addresses,
     * routing, DNS servers, proxy settings, VPN state, and more. Keys follow a hierarchical
     * path convention (e.g. `"State:/Network/Global/IPv4"`).
     * @param pattern An optional regular expression that filters which keys are included. Omit or pass `null` to return all keys (equivalent to `".*"`).
     * @returns A dictionary mapping key strings to their current values. Values may be dictionaries, arrays, strings, or numbers depending on the key.
     */
    function configurationStore(pattern?: string | null): Record<string, any>;

    /**
     * Returns a mapping of all configured network location UUIDs to their display names.
     *
     * Use this to discover available locations before calling `configurationSetLocation()`.
     * @returns A dictionary mapping UUID strings to human-readable location names.
     */
    function configurationLocations(): Record<string, string>;

    /**
     * Switches the active network location to the one with the given name or UUID.
     *
     * Pass the location's display name (e.g. `"Home"`) or its UUID from `configurationLocations()`.
     * The change is applied immediately. Returns `false` if the location was not found or
     * the preferences could not be committed (e.g. insufficient privileges).
     * @param location A location display name or UUID string.
     * @returns `true` if the location was changed successfully, `false` otherwise.
     */
    function configurationSetLocation(location: string): boolean;

    /**
     * Creates a watcher that fires a callback when System Configuration dynamic store keys change.
     *
     * Call `setKeys()` to specify which keys (or patterns) to watch, `setCallback()` to register
     * the handler, then `start()` to begin monitoring. The module automatically stops and
     * destroys all watchers on `hs.reload()`.
     * @returns A new `HSNetworkConfigurationWatcher` object.
     */
    function configurationWatcher(): HSNetworkConfigurationWatcher;

    /**
     * Sends ICMP Echo Requests to `server` and reports results via a callback.
     *
     * DNS resolution and the first ping begin immediately. The returned object can be used to
     * pause, resume, or cancel the ping, and to read statistics. The ping runs to completion,
     * with its callback, even if you don't keep a reference to it.
     *
     * The `options` argument may be:
     * - Omitted (or `undefined`) — uses all defaults.
     * - A callback function — used as the event handler with all other options at their defaults.
     * - An object with any of: `count` (integer, default 5), `interval` (seconds, default 1.0),
     *   `timeout` (seconds per packet, default 2.0), `family` (`"any"` | `"ipv4"` | `"ipv6"`, default `"any"`),
     *   and `callback` (function).
     *
     * The callback receives `(ping, event, info)`:
     * - `"didStart"` — info is the resolved IP address string.
     * - `"didFail"` — info is an error message string (e.g. DNS failure).
     * - `"sendPacketFailed"` — info is `[packetObject, errorString]`.
     * - `"receivedPacket"` — info is the packet object (see `HSNetworkPing.packets()`).
     * - `"didFinish"` — info is the summary string.
     * @param server A hostname or IP address to ping.
     * @param options A callback function or options object. Optional.
     * @returns An `HSNetworkPing` object, or `null` if the arguments are invalid.
     */
    function ping(server: string, options?: ((ping: HSNetworkPing, event: string, info: any) => void) | {count?: number, interval?: number, timeout?: number, family?: string, callback?: (ping: HSNetworkPing, event: string, info: any) => void}): HSNetworkPing | null;

    /**
     * A dictionary of named flag constants for use with `HSNetworkReachability.status()`.
     *
     * Compare individual bits against these constants to determine which network conditions apply.
     * The numeric values match the deprecated `SCNetworkReachabilityFlags` for backward compatibility.
     *
     * Keys: `transientConnection`, `reachable`, `connectionRequired`, `connectionOnTraffic`,
     * `interventionRequired`, `connectionOnDemand`, `isLocalAddress`, `isDirect`.
     */
    const reachabilityFlags: Record<string, number>;

}

/**
 * A watcher for System Configuration dynamic store key changes. Create with `hs.network.configurationWatcher()`.
 */
declare class HSNetworkConfigurationWatcher {
    /**
     * Specifies which dynamic store keys (or key patterns) to watch for changes.
     *
     * Must be called before `start()`. Each element of `keys` is treated as a string literal
     * when `pattern` is `false` (the default), or as a regular expression when `pattern` is `true`.
     * Calling `setKeys` again replaces the previous set of watched keys.
     * @param keys An array of exact key strings (when `pattern` is `false`) or regular expressions (when `pattern` is `true`).
     * @param pattern Pass `true` to treat each element of `keys` as a regular expression; omit or pass `false` for literal key matching.
     * @returns This watcher for chaining.
     */
    setKeys(keys: string[], pattern?: boolean): HSNetworkConfigurationWatcher;

    /**
     * Sets the callback invoked when a watched key changes.
     *
     * The callback receives `(watcher, changedKeys)` where `changedKeys` is an array of key
     * strings that changed since the last notification. Call `hs.network.configurationStore()`
     * inside the callback to read the updated values.
     * @param callback Called whenever a watched key changes.
     * @returns This watcher for chaining.
     */
    setCallback(callback: (watcher: HSNetworkConfigurationWatcher, changedKeys: string[]) => void): HSNetworkConfigurationWatcher;

    /**
     * Starts watching for dynamic store changes.
     *
     * The callback registered with `setCallback()` will be invoked whenever a key matching the
     * patterns registered with `setKeys()` changes. Call `setKeys()` and `setCallback()` before
     * calling `start()`.
     * @remarks A started watcher, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns This watcher for chaining.
     */
    start(): HSNetworkConfigurationWatcher;

    /**
     * Stops watching for dynamic store changes.
     *
     * The callback will no longer be invoked. Call `start()` again to resume monitoring.
     * @returns This watcher for chaining.
     */
    stop(): HSNetworkConfigurationWatcher;

}

/**
 * Object representing an active or completed ICMP ping operation.
 * Create instances with `hs.network.ping()`.
 */
declare class HSNetworkPing {
    /**
     * Returns packet statistics for all sent packets, or for a single packet by its zero-based sequence number.
     *
     * Each packet object contains:
     * - `sequenceNumber` (number) — zero-based index
     * - `icmpIdentifier` (number) — the ICMP identifier used (may be kernel-assigned)
     * - `status` (string) — `"sent"`, `"received"`, or `"timeout"`
     * - `rtt` (number | null) — round-trip time in seconds, or `null` if no reply was received
     * @param sequenceNumber Omit to get all packets as an array; pass an integer to get a single packet object, or `null` if that sequence does not exist.
     * @returns An array of packet objects when called without arguments, or a single packet object (or `null`).
     */
    packets(sequenceNumber?: number): any;

    /**
     * Returns a human-readable summary of the ping results in standard ping format.
     * @returns A multi-line string with transmission statistics and round-trip timing.
     */
    summary(): string;

    /**
     * Suspends the ping. No further packets are sent until `resume()` is called.
     * @returns This ping object if still active, or `null` if the ping has already finished.
     */
    pause(): HSNetworkPing | null;

    /**
     * Resumes a paused ping, continuing from where it left off.
     * @returns This ping object if still active, or `null` if the ping has already finished.
     */
    resume(): HSNetworkPing | null;

    /**
     * Immediately stops the ping, firing the `"didFinish"` callback with statistics collected so far.
     */
    cancel(): void;

    /**
     * Replaces the ping's callback function.
     *
     * The callback receives `(ping, event, info)`:
     * - `"didStart"` — info is the resolved IP address string.
     * - `"didFail"` — info is an error message string.
     * - `"sendPacketFailed"` — info is `[packetObject, errorString]`.
     * - `"receivedPacket"` — info is the packet object.
     * - `"didFinish"` — info is the summary string.
     * @param callback The new callback function.
     * @returns This ping object for chaining.
     */
    setCallback(callback: (ping: HSNetworkPing, event: string, info: any) => void): HSNetworkPing;

    /**
     * The resolved IP address of the target, or `"<unresolved address>"` if DNS has not yet completed.
     */
    readonly address: string;

    /**
     * The hostname or IP address string originally passed to `hs.network.ping()`.
     */
    readonly server: string;

    /**
     * The number of ICMP Echo Requests sent so far.
     */
    readonly sent: number;

    /**
     * The total number of ICMP Echo Requests to send. May be increased while the ping is running
     * provided the new value is greater than the number already sent.
     */
    count: number;

    /**
     * `true` while the ping is actively sending and waiting for replies.
     */
    readonly isRunning: boolean;

    /**
     * `true` when the ping has been suspended with `pause()`.
     */
    readonly isPaused: boolean;

}

/**
 * An active or inactive network reachability monitor. Create with `hs.network.reachability*()`.
 */
declare class HSNetworkReachability {
    /**
     * Returns the current reachability flags as a numeric bitmask.
     *
     * Compare against constants in `hs.network.reachabilityFlags`. Returns `0` if the
     * network is currently unreachable.
     * @returns A number representing the current reachability bitmask.
     */
    status(): number;

    /**
     * Returns a human-readable summary of the current reachability flags.
     *
     * The string contains 8 characters in order: `t` (transient/expensive), `R` (reachable),
     * `c` (connectionRequired), `C` (connectionOnTraffic — always `-`), `i` (interventionRequired/constrained),
     * `D` (connectionOnDemand — always `-`), `l` (isLocalAddress — always `-`), `d` (isDirect).
     * A letter appears when that flag is set; `-` appears when it is clear.
     * @returns An 8-character flag string such as `"-R-----d"`.
     */
    statusString(): string;

    /**
     * Replaces the callback invoked when reachability changes.
     *
     * The callback receives `(reachability, flags)` where `flags` is the same numeric
     * bitmask as returned by `status()`. Call `start()` after `setCallback()` to begin
     * monitoring.
     * @param callback Called on each reachability status change.
     * @returns This reachability object for chaining.
     */
    setCallback(callback: (reachability: HSNetworkReachability, flags: number) => void): HSNetworkReachability;

    /**
     * Starts monitoring for reachability changes.
     *
     * After calling `start()`, the callback registered with `setCallback()` is invoked
     * whenever the reachability status changes.
     * @remarks A started object, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns This reachability object for chaining.
     */
    start(): HSNetworkReachability;

    /**
     * Stops monitoring for reachability changes.
     *
     * The callback will no longer be invoked. Call `start()` again to resume monitoring.
     * @returns This reachability object for chaining.
     */
    stop(): HSNetworkReachability;

}

/**
 * Module for creating and displaying macOS system notifications.
 *
 * macOS notifications require user permission before they will appear. Request it once
 * (typically at startup) via `hs.permissions.requestNotifications()` and it will be
 * remembered across sessions:
 *
 * ```js
 * hs.permissions.requestNotifications().then(granted => {
 *     if (granted) hs.notify.show("Hammerspoon", "Notifications are enabled!")
 * })
 * ```
 *
 * ## Quick notification
 *
 * ```js
 * // Fire and forget
 * hs.notify.show("Build complete", "Your project compiled successfully.")
 *
 * // With a callback invoked when the user interacts
 * hs.notify.show("Build complete", "Click to view the log.", (response) => {
 *     console.log("User tapped:", response.actionIdentifier)
 * })
 * ```
 *
 * ## Rich notification
 *
 * ```js
 * const n = hs.notify.create({
 *     title:    "New message",
 *     subtitle: "From Alice",
 *     body:     "Are you free tonight?",
 *     sound:    true,
 *     threadIdentifier: "messages-alice",
 *     actions: [
 *         { identifier: "REPLY", title: "Reply", textInput: true,
 *           textInputButtonTitle: "Send", textInputPlaceholder: "Type a reply…" },
 *         { identifier: "DISMISS", title: "Dismiss", destructive: true }
 *     ],
 *     callback: (response) => {
 *         if (response.actionIdentifier === "REPLY") {
 *             console.log("Reply text:", response.userText)
 *         }
 *     }
 * })
 * n.send()
 * // Later, if needed:
 * n.withdraw()
 * ```
 *
 * The `callback` function receives an `HSNotificationResponse`, and `create()` takes an
 * `HSNotificationOptions`.
 *
 * ## Triggers
 *
 * Pass a `trigger` object in `create()`'s options to schedule the notification instead of delivering it
 * **Time interval** — deliver after a fixed delay in seconds (minimum 60 s):
 * ```js
 * trigger: { type: "timeInterval", interval: 300 }
 * ```
 *
 * **Calendar** — deliver at a specific date/time. Provide either a JS `Date` object or individual
 * date-component keys; any omitted component matches every value:
 * ```js
 * // At a specific moment
 * trigger: { type: "calendar", date: new Date("2026-06-01T09:00:00") }
 *
 * // At 09:00 on the next day that matches (e.g. next Monday, weekday 2)
 * trigger: { type: "calendar", weekday: 2, hour: 9, minute: 0 }
 * ```
 * Supported component keys: `year`, `month`, `day`, `hour`, `minute`, `second`, `weekday`.
 */
declare namespace hs.notify {
    /**
     * Display a notification immediately.
     * @param title The notification title
     * @param body The notification body text
     * @param callback Optional function called when the user taps the notification.
     */
    function show(title: string, body: string, callback?: (response: HSNotificationResponse) => void): void;

    /**
     * Create a richly configured notification without sending it yet.
     * @param options How to configure the notification
     * @returns An `HSNotification` object. Call `.send()` on it to deliver the notification.
     */
    function create(options: HSNotificationOptions): HSNotification | null;

    /**
     * Remove all delivered Hammerspoon notifications from Notification Center.
     */
    function removeAllDelivered(): void;

    /**
     * Cancel all pending (not yet delivered) Hammerspoon notifications.
     */
    function removeAllPending(): void;

}

/**
 * A notification created by `hs.notify.new()`.
 *
 * Call `.send()` to deliver it to macOS Notification Center. You can hold a reference
 * to the object and call `.withdraw()` later to remove it.
 */
declare class HSNotification {
    /**
     * Deliver this notification immediately to Notification Center.
     * @returns self, for method chaining
     */
    send(): HSNotification;

    /**
     * Remove this notification from Notification Center (if delivered) or cancel it (if pending).
     */
    withdraw(): void;

    /**
     * The unique identifier assigned to this notification.
     * Use it to correlate with system notification APIs if needed.
     */
    readonly identifier: string;

}

/**
 * How the user interacted with a notification, passed to its callback
 */
interface HSNotificationResponse {
    /** `"DEFAULT"` when the user tapped the notification body; `"DISMISS"` when dismissed (if `.customDismissAction` is set); otherwise the action's `identifier` */
    actionIdentifier: string;
    /** Text entered in a `textInput` action; only present when applicable */
    userText?: string;
    /** The `userInfo` object originally passed to `create()`, if any */
    userInfo: Record<string, any>;
    /** The notification's unique identifier */
    notificationId: string;
}

/**
 * The options for `hs.notify.create()`
 */
interface HSNotificationOptions {
    /** The bold heading line */
    title: string;
    /** A second line shown beneath the title */
    subtitle?: string;
    /** The main message body */
    body?: string;
    /** `true` (the default) for the default sound, `false` for none, or the name of an `.aiff` file */
    sound?: boolean | string;
    /** Value to show on the app icon badge */
    badge?: number;
    /** Groups related notifications visually in Notification Center */
    threadIdentifier?: string;
    /** Arbitrary payload passed back to the callback */
    userInfo?: Record<string, any>;
    /** Controls Focus/DND behaviour. Defaults to `"active"` */
    interruptionLevel?: "passive" | "active" | "timeSensitive";
    /** When to deliver the notification (see the module documentation). Omit for immediate delivery */
    trigger?: {type: "timeInterval", interval: number} | {type: "calendar", date?: Date, year?: number, month?: number, day?: number, hour?: number, minute?: number, second?: number, weekday?: number};
    /** Action buttons */
    actions?: HSNotificationAction[];
    /** Invoked when the user interacts with the notification */
    callback?: (response: HSNotificationResponse) => void;
}

/**
 * An action button of a notification
 */
interface HSNotificationAction {
    /** Unique identifier passed to the callback */
    identifier: string;
    /** Button label */
    title: string;
    /** Renders the title in a destructive (red) style. Defaults to `false` */
    destructive?: boolean;
    /** Brings Hammerspoon to the foreground when tapped. Defaults to `false` */
    foreground?: boolean;
    /** Converts this action to an inline text-reply button. Defaults to `false` */
    textInput?: boolean;
    /** Label on the reply send button (requires `textInput: true`). Defaults to `"Send"` */
    textInputButtonTitle?: string;
    /** Placeholder shown in the text field (requires `textInput: true`). Defaults to `""` */
    textInputPlaceholder?: string;
}

/**
 * Recognize text in images using Apple's Vision framework.
 *
 * `hs.ocr` provides access to on-device text recognition without requiring
 * network access or any third-party dependencies. Pass a file path to
 * `recognizeText()` and receive back an `HSOCRResult` containing the full
 * recognized text and individual per-region observations with confidence
 * scores and normalized bounding boxes.
 */
declare namespace hs.ocr {
    /**
     * Recognize text in the image at the given file path.
     *
     * Returns a Promise that resolves with an `HSOCRResult` containing all
     * recognized text and per-region observations. The image must exist on
     * disk; URLs and data buffers are not supported.
     *
     * Recognition is performed on a background thread; the main thread is
     * not blocked during the operation.
     * @param path Absolute path to the image file.
     * @param options How to recognize the text, or `null` for the defaults
     * @returns Resolves with the recognition result.
     */
    function recognizeText(path: string, options?: {
        /** `"accurate"` (the default) uses a larger neural network for better results; `"fast"` trades accuracy for speed */
        recognitionLevel?: "accurate" | "fast";
        /** From 0 to 1, defaulting to `0`. Observations whose `confidence` is below this are excluded from `result.observations` (and therefore from `result.text`) */
        minimumConfidence?: number;
        /** BCP-47 language codes, e.g. `["en-US", "fr-FR"]`, to hint Vision toward specific languages. Use `supportedLanguages()` to enumerate the available codes for the current device */
        languages?: string[];
        /** When `true`, Vision selects recognition languages automatically, overriding `languages`. Defaults to `false` */
        automaticallyDetectsLanguage?: boolean;
    } | null): Promise<HSOCRResult>;

    /**
     * Returns the BCP-47 language codes supported by the Vision text recognizer
     * on this device.
     *
     * The set of languages varies between macOS versions and hardware. Call
     * this at runtime to discover which codes are valid for the `languages`
     * option passed to `recognizeText()`.
     * @returns An array of BCP-47 language code strings (e.g. `["en-US", "fr-FR"]`).
     */
    function supportedLanguages(): string[];

}

/**
 * A single region of text recognized in an image.
 *
 * Instances are delivered inside the `observations` array of an `HSOCRResult`.
 * Each observation represents a discrete text run found in the source image,
 * along with a confidence score and a normalized bounding box.
 *
 * Bounding-box coordinates use a **normalized top-left-origin** system:
 * `(0, 0)` is the top-left corner of the image and `(1, 1)` is the bottom-right.
 * This matches the convention used by most image-processing tools and differs
 * from Vision's internal bottom-left-origin system (the conversion is automatic).
 */
declare class HSOCRObservation {
    /**
     * Returns a plain object describing this observation, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the observation's `text`, `confidence` and `bounds`
     */
    toJSON(): {text: string, confidence: number, bounds: HSRect};

    /**
     * The recognized text string for this observation.
     */
    readonly text: string;

    /**
     * Recognition confidence in the range `0.0` (uncertain) to `1.0` (certain).
     *
     * Use `minimumConfidence` in the options passed to `recognizeText()` to
     * pre-filter observations below a threshold rather than filtering here.
     */
    readonly confidence: number;

    /**
     * Normalized bounding box of this observation in the source image, as an `HSRect`.
     *
     * All values are in the range 0–1 with **top-left origin**
     * (`(0, 0)` = top-left corner, `(1, 1)` = bottom-right corner).
     * Use `bounds.x`, `bounds.y`, `bounds.w`, and `bounds.h` to access the components.
     */
    readonly bounds: HSRect;

}

/**
 * The result of a text recognition operation on an image.
 *
 * An `HSOCRResult` is returned by `hs.ocr.recognizeText()` and bundles the
 * full recognized text together with an array of per-region observations,
 * each carrying its own confidence score and bounding box.
 */
declare class HSOCRResult {
    /**
     * Returns a plain object describing this result, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the result's `text` and `observations`
     */
    toJSON(): {text: string, observations: HSOCRObservation[]};

    /**
     * The full recognized text from the image, with each observation's text
     * joined by newlines in the order Vision returned them.
     *
     * Use this when you only need the raw text and don't care about bounding
     * boxes or per-region confidence scores.
     */
    readonly text: string;

    /**
     * The individual text observations that make up this result.
     *
     * Each entry in the array is an `HSOCRObservation` with its own `text`,
     * `confidence`, and `bounds` properties. Observations are returned in the
     * order Vision produced them (typically top-to-bottom, left-to-right, but
     * this is image-dependent).
     */
    readonly observations: HSOCRObservation[];

}

/**
 * Run AppleScript and OSA JavaScript from Hammerspoon scripts.
 *
 * Script execution is isolated in a separate XPC helper process
 * (`HammerspoonOSAScriptHelper`). If a script crashes or deadlocks, only the
 * helper is affected — the main app remains stable and the next call
 * reconnects automatically.
 *
 * ## Async API (Promise-based)
 *
 * Every async function returns a `Promise` that **always resolves** (never rejects)
 * with an `HSOSAScriptResult`: whether the script succeeded, its parsed result, and its raw result
 * or error message.
 *
 * ## Parallel execution
 *
 * Async scripts run **in parallel**, and their Promises resolve in whatever
 * order the scripts finish, not the order they were started. A slow script
 * (for example one waiting up to two minutes for an unresponsive application
 * to answer an AppleEvent) does not hold up any other script.
 *
 * If your scripts must run in a strict order, chain them so that each one
 * only starts once the previous one has finished:
 *
 * ```javascript
 * hs.osascript.applescript('tell application "Music" to pause')
 *   .then(() => hs.osascript.applescript('tell application "Music" to set sound volume to 50'))
 *   .then(() => hs.osascript.applescript('tell application "Music" to play'));
 * ```
 *
 * or, inside an `async` function:
 *
 * ```javascript
 * async function restartMusic() {
 *   await hs.osascript.applescript('tell application "Music" to pause');
 *   await hs.osascript.applescript('tell application "Music" to set sound volume to 50');
 *   await hs.osascript.applescript('tell application "Music" to play');
 * }
 * ```
 *
 * ## No user interface
 *
 * Scripts cannot show user interface of their own. The helper process runs in
 * the background, so Standard Additions commands that interact with the user,
 * such as `display dialog`, fail with the error "No user interaction allowed."
 * (`success` is `false`). Scripts can still tell
 * other applications to do things, including showing their own windows.
 *
 * To interact with the user, use Hammerspoon's own APIs instead, such as
 * `hs.ui.dialog()`, `hs.ui.alert()`, `hs.ui.textPrompt()`, `hs.ui.filePicker()`
 * or `hs.notify`, and pass the results to your script if needed.
 *
 * ## Sync API
 *
 * The `*Sync` variants block until the script completes and return the same
 * `{ success, result, raw }` object directly.
 *
 * **Warning:** while a sync call is running, Hammerspoon's main thread is
 * blocked. Nothing else in Hammerspoon can run: no timers, hotkeys, event
 * watchers, UI updates, or console. If the target application is slow to
 * respond, Hammerspoon hangs until it does, or until the AppleEvent times out
 * (two minutes by default). If the target application tries to talk back to
 * Hammerspoon while it is blocked, both wait on each other until that timeout.
 * Prefer the async API, and only use the `*Sync` variants for scripts that are
 * known to finish quickly.
 *
 * The `result` field is typed based on what the script returned: strings,
 * numbers, booleans, lists, and records are all mapped to their JavaScript
 * equivalents. `null` is used for AppleScript's `missing value` and for any
 * failure case.
 *
 * ## Examples
 *
 * **Return a string (async):**
 * ```javascript
 * hs.osascript.applescript('return "hello"')
 *   .then(r => console.log(r.result));  // "hello"
 * ```
 *
 * **Return a string (sync):**
 * ```javascript
 * const r = hs.osascript.applescriptSync('return "hello"');
 * console.log(r.result);  // "hello"
 * ```
 *
 * **Interact with an application:**
 * ```javascript
 * hs.osascript.applescript('tell application "Finder" to get name of home')
 *   .then(r => console.log(r.result));  // e.g. "cmsj"
 * ```
 *
 * **Handle errors (the Promise never rejects — check `success`):**
 * ```javascript
 * hs.osascript.applescript('this is not valid')
 *   .then(r => {
 *     if (!r.success) console.log("Error:", r.raw);
 *   });
 * ```
 *
 * **OSA JavaScript:**
 * ```javascript
 * hs.osascript.javascript('Application("Finder").name()')
 *   .then(r => console.log(r.result));  // "Finder"
 * ```
 *
 * **Run a script from a file:**
 * ```javascript
 * hs.osascript.applescriptFromFile('/Users/me/scripts/notify.applescript')
 *   .then(r => console.log(r.success));
 * ```
 */
declare namespace hs.osascript {
    /**
     * Run an AppleScript source string.
     *
     * Scripts run in parallel; chain Promises if they must run in order (see the module overview).
     * @param source The AppleScript source code to compile and execute.
     * @returns A `Promise` resolving to `{ success, result, raw }`.
     */
    function applescript(source: string): Promise<HSOSAScriptResult>;

    /**
     * Run an OSA JavaScript source string.
     *
     * OSA JavaScript is Apple's Open Scripting Architecture dialect of
     * JavaScript, distinct from the JavaScriptCore engine that runs
     * Hammerspoon scripts themselves.
     *
     * Scripts run in parallel; chain Promises if they must run in order (see the module overview).
     * @param source The OSA JavaScript source code to compile and execute.
     * @returns A `Promise` resolving to `{ success, result, raw }`.
     */
    function javascript(source: string): Promise<HSOSAScriptResult>;

    /**
     * Read a file from disk and execute its contents as AppleScript.
     *
     * The file is read in the main process before being sent to the XPC
     * helper. If the file cannot be read the promise resolves immediately
     * with `{ success: false, result: null, raw: "Failed to read file: <path>" }`.
     * @param path Absolute path to the AppleScript source file.
     * @returns A `Promise` resolving to `{ success, result, raw }`.
     */
    function applescriptFromFile(path: string): Promise<HSOSAScriptResult>;

    /**
     * Read a file from disk and execute its contents as OSA JavaScript.
     *
     * The file is read in the main process before being sent to the XPC
     * helper. If the file cannot be read the promise resolves immediately
     * with `{ success: false, result: null, raw: "Failed to read file: <path>" }`.
     * @param path Absolute path to the OSA JavaScript source file.
     * @returns A `Promise` resolving to `{ success, result, raw }`.
     */
    function javascriptFromFile(path: string): Promise<HSOSAScriptResult>;

    /**
     * Low-level execution entry point used by the higher-level helpers.
     *
     * Prefer `applescript()` or `javascript()` over calling this directly.
     * @param source The script source code.
     * @param language The OSA language name — must be `"AppleScript"` or `"JavaScript"`.
     * @returns A `Promise` resolving to `{ success, result, raw }`.
     */
    function _execute(source: string, language: string): Promise<HSOSAScriptResult>;

    /**
     * Run an AppleScript source string synchronously.
     *
     * **Warning:** blocks Hammerspoon's main thread until the script completes, so
     * nothing else in Hammerspoon can run in the meantime. Prefer the async API.
     * @param source The AppleScript source code to compile and execute.
     * @returns An object `{ success, result, raw }`, or `null` on XPC failure.
     */
    function applescriptSync(source: string): HSOSAScriptResult | null;

    /**
     * Run an OSA JavaScript source string synchronously.
     *
     * **Warning:** blocks Hammerspoon's main thread until the script completes, so
     * nothing else in Hammerspoon can run in the meantime. Prefer the async API.
     * @param source The OSA JavaScript source code to compile and execute.
     * @returns An object `{ success, result, raw }`, or `null` on XPC failure.
     */
    function javascriptSync(source: string): HSOSAScriptResult | null;

    /**
     * Read a file from disk and execute its contents as AppleScript synchronously.
     *
     * **Warning:** blocks Hammerspoon's main thread until the script completes, so
     * nothing else in Hammerspoon can run in the meantime. Prefer the async API.
     * @param path Absolute path to the AppleScript source file.
     * @returns An object `{ success, result, raw }`, or `null` on XPC failure.
     */
    function applescriptSyncFromFile(path: string): HSOSAScriptResult | null;

    /**
     * Read a file from disk and execute its contents as OSA JavaScript synchronously.
     *
     * **Warning:** blocks Hammerspoon's main thread until the script completes, so
     * nothing else in Hammerspoon can run in the meantime. Prefer the async API.
     * @param path Absolute path to the OSA JavaScript source file.
     * @returns An object `{ success, result, raw }`, or `null` on XPC failure.
     */
    function javascriptSyncFromFile(path: string): HSOSAScriptResult | null;

    /**
     * Low-level synchronous execution entry point.
     *
     * Prefer `applescriptSync()` or `javascriptSync()` over calling this directly.
     *
     * **Warning:** blocks Hammerspoon's main thread until the script completes, so
     * nothing else in Hammerspoon can run in the meantime. Prefer the async API.
     * @param source The script source code.
     * @param language The OSA language name — must be `"AppleScript"` or `"JavaScript"`.
     * @returns An object `{ success, result, raw }`, or `null` on XPC failure.
     */
    function _executeSync(source: string, language: string): HSOSAScriptResult | null;

}

/**
 * The outcome of running a script
 */
interface HSOSAScriptResult {
    /** `true` if the script ran without error */
    success: boolean;
    /** Parsed return value of the script, or `null` on failure */
    result: any;
    /** Raw string representation of the result, or the error message on failure */
    raw: string;
}

/**
 * Module for interacting with the macOS pasteboard (clipboard)
 *
 * The macOS pasteboard is "rich" — a single clipboard operation can carry multiple representations
 * of the same content for different applications to consume. For example, text copied from a web
 * browser may carry plain text, HTML, and RTF representations simultaneously.
 *
 * ## Basic Usage
 *
 * ```js
 * // Read and write plain text
 * const text = hs.pasteboard.readString()
 * hs.pasteboard.writeString("Hello from Hammerspoon!")
 *
 * // Check what types are currently on the pasteboard
 * const available = hs.pasteboard.types()
 *
 * // Write multiple representations at once
 * hs.pasteboard.writeObjects({
 *     "public.utf8-plain-text": "Hello",
 *     "public.html": "<b>Hello</b>"
 * })
 *
 * // Watch for pasteboard changes
 * const handler = (changeCount) => {
 *     console.log("Pasteboard changed, count:", changeCount)
 *     console.log("New text:", hs.pasteboard.readString())
 * }
 * hs.pasteboard.on("change", handler)
 * // Later: hs.pasteboard.off("change", handler)
 * ```
 *
 * ## Pasteboard Conventions (nspasteboard.org)
 *
 * macOS has no built-in notification API for transient or confidential clipboard content, so a
 * community convention has emerged (see [nspasteboard.org](https://nspasteboard.org)) around four
 * `org.nspasteboard.*` UTI marker types. These markers carry no payload — their mere presence on
 * the pasteboard signals intent to other applications.
 *
 * ### Standard marker UTIs
 *
 * | UTI | Meaning |
 * |-----|---------|
 * | `org.nspasteboard.TransientType` | Content is temporary; it will be removed or overwritten shortly. Clipboard historians should **not** record this change. |
 * | `org.nspasteboard.ConcealedType` | Content is sensitive (e.g. a password). Historians should obfuscate it if displayed and ideally encrypt it if stored. |
 * | `org.nspasteboard.AutoGeneratedType` | Content was placed by an application without any user Copy action. Historians should generally skip recording it. |
 * | `org.nspasteboard.source` | The bundle identifier of the application that placed the content. Use an empty string when the source is unknown. |
 *
 * ### Legacy proprietary markers
 *
 * Several apps defined their own markers before the `org.nspasteboard.*` standard existed.
 * Clipboard historians should also honour these for compatibility:
 *
 * | UTI | Application |
 * |-----|-------------|
 * | `de.petermaurer.TransientPasteboardType` | TextExpander, Butler |
 * | `com.typeit4me.clipping` | TypeIt4Me |
 * | `Pasteboard generator type` | Typinator |
 * | `com.agilebits.onepassword` | 1Password (confidential) |
 * | `com.apple.is-remote-clipboard` | macOS (remote content) |
 *
 * ### For scripts that write to the pasteboard
 *
 * If your script temporarily commandeers the pasteboard (e.g. to trigger a paste), add
 * `org.nspasteboard.TransientType` so clipboard historians skip the entry:
 *
 * ```js
 * hs.pasteboard.writeObjects({
 *     "public.utf8-plain-text": "temporary value",
 *     "org.nspasteboard.TransientType": ""
 * })
 * ```
 *
 * For sensitive content such as a generated password, use `org.nspasteboard.ConcealedType`:
 *
 * ```js
 * hs.pasteboard.writeObjects({
 *     "public.utf8-plain-text": "s3cr3t!",
 *     "org.nspasteboard.ConcealedType": ""
 * })
 * ```
 *
 * ### For scripts that monitor the pasteboard
 *
 * If you are building a clipboard history tool with `on`, skip or obfuscate entries that
 * carry any of the marker UTIs listed above:
 *
 * ```js
 * const SKIP_TYPES = [
 *     "org.nspasteboard.TransientType",
 *     "org.nspasteboard.AutoGeneratedType",
 *     "de.petermaurer.TransientPasteboardType",
 *     "com.typeit4me.clipping",
 *     "Pasteboard generator type",
 * ]
 * const CONCEAL_TYPES = [
 *     "org.nspasteboard.ConcealedType",
 *     "com.agilebits.onepassword",
 * ]
 *
 * hs.pasteboard.on("change", (changeCount) => {
 *     const types = hs.pasteboard.types()
 *     if (SKIP_TYPES.some(t => types.includes(t))) return        // ignore transient
 *     const conceal = CONCEAL_TYPES.some(t => types.includes(t)) // handle sensitively
 *     // … record or display the pasteboard contents …
 * })
 * ```
 */
declare namespace hs.pasteboard {
    /**
     * Read plain text from the pasteboard
     * @returns The plain text string, or null if not available
     */
    function readString(): string | null;

    /**
     * Read HTML from the pasteboard
     * @returns The HTML string, or null if not available
     */
    function readHTML(): string | null;

    /**
     * Read RTF from the pasteboard
     * @returns The RTF string, or null if not available
     */
    function readRTF(): string | null;

    /**
     * Read a URL from the pasteboard
     *
     * If several URLs are on the pasteboard, this returns the first; use `readURLs()` for all of them.
     * As with `readURLs()`, file-reference URLs (`file:///.file/id=...`) are resolved to file-path
     * URLs (`file:///...`) when possible.
     * @returns The URL as a string, or null if not available
     */
    function readURL(): string | null;

    /**
     * Read all URLs from the pasteboard (for example, multiple files copied in Finder).
     *
     * File-reference URLs (`file:///.file/id=...`) are resolved to standard file-path URLs
     * (`file:///...`) when possible.
     * @returns An array of URL strings, or an empty array if no URLs are available
     */
    function readURLs(): string[];

    /**
     * Read an image from the pasteboard
     * @returns An HSImage, or null if not available
     */
    function readImage(): HSImage | null;

    /**
     * Read raw data for a specific UTI type, returned as a base64-encoded string.
     * Use this for types not covered by the convenience read methods.
     * @param uti A UTI type string (e.g. "com.adobe.pdf")
     * @returns A base64-encoded string, or null if the type is not available
     */
    function readData(uti: string): string | null;

    /**
     * Read raw bytes for a specific UTI type as a `Uint8Array`.
     *
     * This is the binary counterpart to `readData()`, avoiding base64 encoding overhead when
     * working with images, PDFs, or SQLite BLOBs.
     * @param uti A UTI type string (e.g. `"public.png"`, `"com.adobe.pdf"`)
     * @returns The raw bytes for the UTI, or null if the type is not available
     */
    function readBytes(uti: string): Uint8Array | null;

    /**
     * Read all items currently on the pasteboard with their UTI representations as `Uint8Array`s.
     *
     * Unlike the single-value readers, this preserves per-item boundaries (for example, multiple
     * files copied in Finder appear as separate objects in the returned array, each carrying its
     * own `"public.file-url"` payload).
     *
     * Reading every representation can be slow and use a lot of memory: apps often provide some
     * formats only on request, so reading them makes the app that copied the data produce each one.
     * Pass `options.types` to read only the UTIs you need, skipping large or unwanted
     * representations (such as `"com.apple.webarchive"` or dynamic `"dyn.*"` types).
     *
     * Items with none of the requested types are left out of the returned array. If `options` is an
     * array, or `options.types` isn't an array of strings, nothing is read and a warning is logged to
     * the Console; unknown options are ignored with a warning.
     * @param options Which representations to read
     * @returns Array of item objects mapping UTI strings to raw bytes
     */
    function readItems(options?: {
        /** The UTIs to read. When omitted, every UTI on every item is read. */
        types?: string[];
    } | null): Array<Record<string, Uint8Array>>;

    /**
     * Write plain text to the pasteboard, replacing all current contents
     * @param str The text string to write
     * @returns true if the write succeeded
     */
    function writeString(str: string): boolean;

    /**
     * Write HTML to the pasteboard, replacing all current contents
     * @param html The HTML string to write
     * @returns true if the write succeeded
     */
    function writeHTML(html: string): boolean;

    /**
     * Write RTF to the pasteboard, replacing all current contents
     * @param rtf The RTF string to write
     * @returns true if the write succeeded
     */
    function writeRTF(rtf: string): boolean;

    /**
     * Write a URL to the pasteboard, replacing all current contents
     * @param url The URL string to write
     * @returns true if the write succeeded
     */
    function writeURL(url: string): boolean;

    /**
     * Write one or more URLs to the pasteboard atomically, replacing all current contents.
     *
     * Writing file URLs via `writeURLs()` uses AppKit's `NSURL` pasteboard representation so
     * Finder and other apps receive proper file references and sandbox extensions when pasting
     * multiple copied files.
     * @param urls Array of URL strings (each must have a scheme, e.g. `"file:///..."` or `"https://..."`)
     * @returns true if the write succeeded
     */
    function writeURLs(urls: string[]): boolean;

    /**
     * Write an image to the pasteboard, replacing all current contents
     * @param image An HSImage to write
     * @returns true if the write succeeded
     */
    function writeImage(image: HSImage): boolean;

    /**
     * Write raw base64-encoded data for a specific UTI type, replacing all current contents.
     * Use this for types not covered by the convenience write methods.
     * @param base64 The data encoded as a base64 string
     * @param uti A UTI type string (e.g. "com.adobe.pdf")
     * @returns true if the write succeeded
     */
    function writeData(base64: string, uti: string): boolean;

    /**
     * Write raw bytes for a specific UTI type, replacing all current contents.
     *
     * This is the binary counterpart to `writeData()`, accepting a `Uint8Array`, any other typed
     * array, or an `ArrayBuffer`.
     * @param bytes The raw bytes to write
     * @param uti A UTI type string (e.g. `"public.png"`, `"com.adobe.pdf"`)
     * @returns true if the write succeeded
     */
    function writeBytes(bytes: Uint8Array | ArrayBuffer, uti: string): boolean;

    /**
     * Write multiple type representations for a single item to the pasteboard atomically, replacing
     * all current contents.
     *
     * Keys must be UTI type strings; values may be strings or binary data (`Uint8Array`, typed
     * array, or `ArrayBuffer`). This is how you provide both a plain-text fallback and richer or
     * binary representations in a single clipboard operation. Values of any other type are skipped,
     * with a warning in the Console.
     * @param representations A JavaScript object mapping UTI strings to strings or raw bytes
     * @returns true if the write succeeded
     */
    function writeObjects(representations: Record<string, string | Uint8Array | ArrayBuffer>): boolean;

    /**
     * Write one or more pasteboard items atomically, replacing all current contents.
     *
     * Each element of `items` is an object mapping UTI type strings to either strings or binary
     * data (`Uint8Array`, typed array, or `ArrayBuffer`), matching the shape returned by
     * `readItems()`. Use this to restore multi-item clipboard contents (such as multiple copied
     * files) or arbitrary multi-UTI binary payloads without losing fidelity.
     *
     * An item whose only key is `"public.file-url"` is written as a file URL, the same way
     * `writeURLs()` writes it. Items with other representations as well are written as raw data.
     * Either way, sandboxed apps that paste a `"public.file-url"` can open the file, so a Finder
     * copy saved with `readItems()` can be restored with `writeItems()` and pasted as files.
     *
     * If any item isn't an object with at least one string or binary value, nothing is written.
     * Within an item, values that aren't strings or binary data are skipped, with a warning in the Console.
     * @param items Array of item objects mapping UTI strings to strings or raw bytes
     * @returns true if the write succeeded
     */
    function writeItems(items: Array<Record<string, string | Uint8Array | ArrayBuffer>>): boolean;

    /**
     * Get all UTI type strings currently on the pasteboard, across all items
     * @returns An array of UTI strings (e.g. ["public.utf8-plain-text", "public.html"])
     */
    function types(): string[];

    /**
     * Check whether a specific UTI type is currently available on the pasteboard
     * @param uti A UTI type string to check for
     * @returns true if the type is available
     */
    function hasType(uti: string): boolean;

    /**
     * Clear all contents from the pasteboard
     */
    function clear(): void;

    /**
     * Register a listener that fires whenever the pasteboard contents change.
     * Because macOS provides no pasteboard change notification API, this is implemented by
     * polling `changeCount` at the interval specified by `watcherInterval`.
     * @param event The event to listen for (the only event this module emits)
     * @param listener Called with the new changeCount whenever the pasteboard changes
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSPasteboardEvent, listener: (changeCount: number) => void): void;

    /**
     * Remove a previously registered pasteboard change listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSPasteboardEvent, listener: (changeCount: number) => void): void;

    /**
     * Register a listener that fires at most once, the next time the pasteboard contents change.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSPasteboardEvent, listener: (changeCount: number) => void): void;

    /**
     * The pasteboard change count. Increments each time any application writes to the pasteboard.
     * Comparing a saved value to the current value is the standard way to detect external changes.
     */
    const changeCount: number;

    /**
     * The polling interval for the pasteboard watcher, in seconds. Defaults to 0.5.
     * Changes take effect the next time a watcher is started (i.e. after removing and re-adding).
     */
    let watcherInterval: number;

}

/**
 * An event name for `hs.pasteboard.on()`, `hs.pasteboard.off()` and `hs.pasteboard.once()`
 *
 * - `"change"`: The pasteboard's contents changed
 */
type HSPasteboardEvent = "change";

/**
 * Module for checking and requesting system permissions
 */
declare namespace hs.permissions {
    /**
     * Check if the app has Accessibility permission
     * @returns true if permission is granted, false otherwise
     */
    function checkAccessibility(): boolean;

    /**
     * Request Accessibility permission (shows system dialog if not granted)
     */
    function requestAccessibility(): void;

    /**
     * Check if the app may post synthetic keyboard and mouse events, which `hs.eventtap` needs to send keystrokes and clicks.
     *
     * macOS keeps this separate from Accessibility, so `checkAccessibility()` can return true while posted events are
     * silently dropped. System Settings lists it with Accessibility (System & App Protection Override on macOS 27.3
     * and later). macOS may not update the result until Hammerspoon 2 is restarted.
     * @returns true if permission is granted, false otherwise
     */
    function checkEventPosting(): boolean;

    /**
     * Request permission to post synthetic keyboard and mouse events (shows the system dialog if not granted).
     *
     * Once the permission is granted, restart Hammerspoon 2 so macOS applies it.
     */
    function requestEventPosting(): void;

    /**
     * Check if the app has Screen Recording permission
     * @returns true if permission is granted, false otherwise
     */
    function checkScreenRecording(): boolean;

    /**
     * Request Screen Recording permission
     * @remarks This will trigger a screen capture which prompts the system dialog
     */
    function requestScreenRecording(): void;

    /**
     * Check if the app has Camera permission
     * @returns true if permission is granted, false otherwise
     */
    function checkCamera(): boolean;

    /**
     * Request Camera permission (shows system dialog if not granted)
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestCamera(): Promise<boolean>;

    /**
     * Check if the app has Microphone permission
     * @returns true if permission is granted, false otherwise
     */
    function checkMicrophone(): boolean;

    /**
     * Request Microphone permission (shows system dialog if not granted)
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestMicrophone(): Promise<boolean>;

    /**
     * Check if the app has permission to display notifications.
     *
     * The result is cached from the last request or check; the cache is refreshed asynchronously,
     * so the very first call in a session may return `false` before the cached value is populated.
     * Use `requestNotifications()` on first launch to ensure the result is accurate.
     * @returns true if notification permission is granted
     */
    function checkNotifications(): boolean;

    /**
     * Request notification permission (shows the system dialog if the user has not yet decided).
     *
     * It is safe to call this on every launch — the dialog only appears once; subsequent calls
     * resolve immediately with the previously granted or denied state.
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestNotifications(): Promise<boolean>;

    /**
     * Check if the app has Location permission.
     * @returns true if permission is granted, false otherwise
     */
    function checkLocation(): boolean;

    /**
     * Request Location permission (shows the system dialog if the user has not yet decided).
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestLocation(): Promise<boolean>;

    /**
     * Check if the app has Input Monitoring permission.
     *
     * Input Monitoring is required for `hs.keyboard` to query and control CapsLock state and LEDs on a
     * per-keyboard basis.
     * @returns true if permission is granted, false otherwise
     */
    function checkInputMonitoring(): boolean;

    /**
     * Request Input Monitoring permission (shows the system dialog if the user has not yet decided).
     */
    function requestInputMonitoring(): void;

    /**
     * Check if the app has Bluetooth permission, which `hs.bluetooth` needs.
     * @returns true if permission is granted, false otherwise
     */
    function checkBluetooth(): boolean;

    /**
     * Request Bluetooth permission (shows the system dialog if the user has not yet decided)
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestBluetooth(): Promise<boolean>;

    /**
     * Check if the app has full access to calendar events, which `hs.eventkit` needs.
     * @returns true if permission is granted, false otherwise
     */
    function checkCalendars(): boolean;

    /**
     * Request full access to calendar events (shows the system dialog if the user has not yet decided)
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestCalendars(): Promise<boolean>;

    /**
     * Check if the app has full access to reminders, which `hs.eventkit`'s reminder methods need.
     * @returns true if permission is granted, false otherwise
     */
    function checkReminders(): boolean;

    /**
     * Request full access to reminders (shows the system dialog if the user has not yet decided)
     * @returns A Promise that resolves to true if granted, false if denied
     */
    function requestReminders(): Promise<boolean>;

    /**
     * Check if the app may speak with the Personal Voices the user has created, which `hs.speech` can then use.
     *
     * Personal Voice is an accessibility feature that creates a synthesized voice that sounds like the user. Voices are created in
     * **System Settings → Accessibility → Personal Voice**.
     * @returns true if permission is granted, false otherwise (including on a Mac that doesn't support Personal Voice)
     */
    function checkPersonalVoice(): boolean;

    /**
     * Request permission to speak with the user's Personal Voices (shows the system dialog if the user has not yet decided).
     *
     * The dialog only appears if "Allow applications to use your Personal Voice" is turned on in
     * **System Settings → Accessibility → Personal Voice**; otherwise the Promise resolves to false.
     * Once granted, the user's Personal Voices are listed by `hs.speech.voices()`, with `isPersonalVoice` set.
     * @returns A Promise that resolves to true if granted, false if denied or unsupported
     */
    function requestPersonalVoice(): Promise<boolean>;

}

/**
 * Module for reading and writing macOS property list (plist) files.
 *
 * Property lists are a structured data format used extensively on Apple platforms
 * for storing configuration, preferences, and serialized data. This module supports
 * both XML and binary plist formats.
 *
 * JavaScript ↔ plist type mapping:
 * - JavaScript strings ↔ plist strings
 * - JavaScript numbers ↔ plist integers and reals
 * - JavaScript booleans ↔ plist true/false
 * - JavaScript arrays ↔ plist arrays
 * - JavaScript objects ↔ plist dictionaries
 * - JavaScript null is not supported by the plist format and will cause write operations to fail
 * - Plist Date and Data values are returned as opaque objects and may not be directly usable in JavaScript
 */
declare namespace hs.plist {
    /**
     * Read a plist file and return its contents as a JavaScript value.
     *
     * Supports both XML and binary plist formats. Returns a JavaScript object for
     * dictionary-rooted plists, an array for array-rooted plists, or a string or
     * number for scalar-rooted plists.
     * @param path Path to the plist file
     * @returns The plist contents, or null if the file could not be read or parsed
     */
    function fromFile(path: string): any;

    /**
     * Read a plist from an XML string and return its contents as a JavaScript value.
     * @param plistString An XML plist string
     * @returns The plist contents, or null if the string could not be parsed
     */
    function fromString(plistString: string): any;

    /**
     * Write a JavaScript object to a plist file on disk.
     *
     * Keys must be strings. Values may be strings, numbers, booleans, arrays, or
     * nested objects. JavaScript null values are not plist-compatible and will cause
     * the write to fail.
     * @param path Destination file path
     * @param data A JavaScript object to serialize as a property list
     * @param binary If true, write binary plist format; if false (default), write XML plist format
     * @returns true if the file was written successfully
     */
    function toFile(path: string, data: Record<string, any>, binary?: boolean): boolean;

    /**
     * Serialize a JavaScript object to a plist string.
     *
     * With binary set to false (default), returns an XML plist string suitable for
     * storing in text files or passing to `readString`. With binary set to true,
     * returns a base64-encoded binary plist string.
     * @param data A JavaScript object to serialize as a property list
     * @param binary If true, produce base64-encoded binary plist output; if false (default), produce an XML string
     * @returns The serialized plist string, or null if serialization failed
     */
    function toString(data: Record<string, any>, binary?: boolean): string | null;

}

/**
 * Monitor and control system power: prevent sleep, read battery state, respond to
 * power events, and lock or sleep the machine.
 *
 * ## Preventing sleep
 *
 * ```js
 * // Prevent the display from sleeping while a task runs
 * hs.power.preventSleep("display")
 * // ... do work ...
 * hs.power.allowSleep("display")
 * ```
 *
 * ## Watching for system events
 *
 * ```js
 * hs.power.on("screensDidLock", () => console.log("Screen locked!"))
 * ```
 *
 * ## Reading battery state
 *
 * ```js
 * const info = hs.power.batteryInfo()
 * if (info) {
 *     console.log(`Battery: ${info.percentage}%, ${info.timeRemaining} minutes remaining`)
 * }
 * ```
 */
declare namespace hs.power {
    /**
     * Prevents the specified type of system sleep.
     *
     * Creates an IOKit power assertion that stops macOS from allowing the specified
     * type of sleep. Call `allowSleep` with the same type to release the assertion.
     * @param type The sleep type to prevent. One of: `"display"` (prevent display idle sleep), `"systemIdle"` (prevent system idle sleep), `"system"` (prevent all system sleep, including from power button or lid close).
     * @returns `true` if the assertion was created successfully.
     */
    function preventSleep(type: string): boolean;

    /**
     * Releases a previously created sleep prevention assertion.
     * @param type The sleep type to allow again. One of: `"display"`, `"systemIdle"`, `"system"`.
     * @returns `true` if an assertion existed and was released, `false` if none was active.
     */
    function allowSleep(type: string): boolean;

    /**
     * Returns whether Hammerspoon is currently preventing the specified type of sleep.
     * @param type The sleep type to check. One of: `"display"`, `"systemIdle"`, `"system"`.
     * @returns `true` if this sleep type is currently being prevented.
     */
    function isSleepPrevented(type: string): boolean;

    /**
     * Simulates user activity, briefly resetting the display idle timer.
     *
     * Equivalent to moving the mouse — does not create a persistent assertion.
     */
    function declareActivity(): void;

    /**
     * Returns the active power management assertions from all processes on the system.
     * @returns The assertions
     */
    function currentAssertions(): {
        /** The process that holds the assertion */
        pid: number;
        /** The assertion's name, if it has one */
        name?: string;
        /** The kind of assertion, e.g. `"PreventUserIdleDisplaySleep"` */
        type?: string;
    }[];

    /**
     * Puts the system to sleep immediately.
     *
     * Requires the Automation permission for System Events.
     */
    function systemSleep(): void;

    /**
     * Locks the screen immediately.
     * @remarks This function uses private API to lock the screen, it may break in a future macOS update
     */
    function lockScreen(): void;

    /**
     * Starts the screensaver immediately.
     */
    function startScreensaver(): void;

    /**
     * Returns a snapshot of all available battery information, or `null` if no battery is present.
     * @returns The battery's information, or `null` if no battery is present. Values are `null` if unavailable on the current hardware
     */
    function batteryInfo(): {
        /** Charge level 0–100, or `-1` if unknown */
        percentage: number;
        /** Whether it's charging */
        isCharging: boolean;
        /** Whether it's fully charged */
        isCharged: boolean;
        /** What the Mac is running on */
        source: "ac" | "battery" | "ups" | "unknown";
        /** Charge cycle count */
        cycleCount: number | null;
        /** Current capacity in mAh */
        capacity: number | null;
        /** Current maximum capacity in mAh */
        maxCapacity: number | null;
        /** Original design capacity in mAh */
        designCapacity: number | null;
        /** Voltage in millivolts */
        voltage: number | null;
        /** Current in milliamps (negative when discharging) */
        amperage: number | null;
        /** Power in watts (negative when discharging) */
        watts: number | null;
        /** Temperature in °C */
        temperature: number | null;
        /** Estimated minutes until the battery is empty, or `null` if calculating or not running on battery */
        timeRemaining: number | null;
        /** Estimated minutes to full charge, or `null` if calculating or not charging */
        timeToFullCharge: number | null;
        /** Battery serial number */
        serial: string | null;
    } | null;

    /**
     * Register a listener for system power/session events, or battery state changes.
     * @param event The event to listen for. `"change"` fires whenever battery state changes; the rest are system power/session events.
     * @param listener Called with no arguments when the event occurs; call batteryInfo() inside a "change" listener to inspect the new battery state
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSPowerEvent, listener: () => void): void;

    /**
     * Remove a previously registered hs.power listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSPowerEvent, listener: () => void): void;

    /**
     * Register a listener that fires at most once for the given hs.power event.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSPowerEvent, listener: () => void): void;

    /**
     * The current battery charge percentage (0–100), or `-1` if no battery is present.
     */
    const percentage: number;

    /**
     * Whether the battery is currently charging.
     *
     * Returns `false` when no battery is present.
     */
    const isCharging: boolean;

    /**
     * The current power source.
     *
     * Returns `"ac"` when plugged in, `"battery"` when on battery power, `"ups"` when
     * powered by a UPS, or `"unknown"` if the source cannot be determined.
     */
    const powerSource: string;

    /**
     * Whether Low Power Mode is currently active.
     */
    const isLowPowerMode: boolean;

    /**
     * Whether the screen is currently locked.
     *
     * This is `true` from the moment the login window takes over the screen (for example after
     * `hs.power.lockScreen()`, or once the screensaver's password delay has passed) until the
     * user unlocks it, and `false` otherwise. Use the `screensDidLock` and `screensDidUnlock`
     * events to be told when this changes.
     */
    const isScreenLocked: boolean;

    /**
     * The current thermal state of the system.
     *
     * Returns one of: `"nominal"`, `"fair"`, `"serious"`, `"critical"`.
     */
    const thermalState: string;

}

/**
 * An event name for `hs.power.on()`, `hs.power.off()` and `hs.power.once()`
 *
 * - `"screensDidSleep"`: The displays went to sleep
 * - `"screensDidWake"`: The displays woke up
 * - `"screensDidLock"`: The screen was locked
 * - `"screensDidUnlock"`: The screen was unlocked
 * - `"screensaverDidStart"`: The screensaver started
 * - `"screensaverDidStop"`: The screensaver stopped
 * - `"screensaverWillStop"`: The screensaver is about to stop
 * - `"systemWillSleep"`: The Mac is about to sleep
 * - `"systemDidWake"`: The Mac woke from sleep
 * - `"systemWillPowerOff"`: The user is logging out, or the Mac is about to shut down or restart
 * - `"sessionDidBecomeActive"`: This user's session became the active one again, after fast user switching
 * - `"sessionDidResignActive"`: Fast user switching moved to another user's session
 * - `"change"`: The battery state changed. Read `hs.power.batteryInfo()` for the new state
 */
type HSPowerEvent = "screensDidSleep" | "screensDidWake" | "screensDidLock" | "screensDidUnlock" | "screensaverDidStart" | "screensaverDidStop" | "screensaverWillStop" | "systemWillSleep" | "systemDidWake" | "systemWillPowerOff" | "sessionDidBecomeActive" | "sessionDidResignActive" | "change";

/**
 * Inspect and control the displays attached to the system.
 *
 * ## Obtaining screens
 *
 * ```javascript
 * const all    = hs.screen.all();   // [HSScreen, ...]
 * const main   = hs.screen.main();   // screen containing the focused window
 * const primary = hs.screen.primary(); // screen with the global menu bar
 * ```
 *
 * ## Navigation
 *
 * ```javascript
 * const right = hs.screen.main().toEast();
 * if (right) console.log("Screen to the right:", right.name);
 * ```
 *
 * ## Display modes
 *
 * ```javascript
 * const s = hs.screen.primary();
 * console.log(s.mode);
 * // → { width: 1440, height: 900, scale: 2, frequency: 60 }
 *
 * s.setMode(1920, 1080, 1, 60);
 * ```
 *
 * ## Screenshots
 *
 * ```javascript
 * hs.screen.main().snapshot()
 *     .then(img => img.saveToFile("/tmp/screen.png"));
 * ```
 *
 * ## Watching for display changes
 *
 * ```javascript
 * hs.screen.on('change', () => {
 *     console.log("Display configuration changed:", hs.screen.all().length, "screens");
 * });
 * ```
 *
 * ## Spaces
 *
 * Each screen has its own ordered list of spaces (Mission Control's desktops and fullscreen
 * apps), and shows one of them at a time: its *current* space. Every space belongs to exactly
 * one screen. The *focused* space is the current space of whichever screen has keyboard focus.
 * So a screen has `spaces` and a `currentSpace`, every `HSSpace` knows its `screen`, and a
 * window knows its `spaces`.
 *
 * This relies on "Displays have separate Spaces" being turned on in System Settings → Desktop &
 * Dock, which is macOS's default. If it's off, macOS treats all your screens as one, so every
 * screen reports the same spaces, which belong to the primary screen.
 *
 * Spaces are identified by numeric IDs, which last as long as the space does. Each space also
 * has a UUID, which macOS keeps across logins, so to find the same space in a later session,
 * save its `uuid` and look it up with `hs.screen.spaceForUUID()`.
 *
 * > Warning: macOS has no public API for Spaces. Hammerspoon uses private functions from
 * > Apple's SkyLight framework, which Apple can change or remove in any macOS update without
 * > notice. If that happens, Spaces features may stop working or return wrong results.
 * > `hs.screen.spacesAvailable()` reports whether the private functions could be found at all,
 * > but it can't detect one whose behaviour has changed.
 *
 * Adding, removing, and switching spaces works by briefly opening Mission Control and clicking
 * its buttons through the Accessibility API, since only macOS itself can make those changes.
 * These need Accessibility permission, return Promises, and visibly open Mission Control. They
 * depend on Mission Control's undocumented internal UI, so they can break in a macOS update too.
 *
 * ```javascript
 * // Switch the main screen to its next space
 * const spaces = hs.screen.main().spaces
 * const index = spaces.findIndex(s => s.isCurrent)
 * spaces[(index + 1) % spaces.length].goto()
 *
 * // Add a desktop, then remove it again
 * hs.screen.main().addSpace()
 *     .then(space => space.remove())
 *     .catch(err => console.error(err))
 *
 * // Watch for screens switching space
 * hs.screen.on('spaceChange', ({ screen, from, to }) => {
 *     console.log(screen.name + " switched to space " + to.id)
 * })
 * ```
 */
declare namespace hs.screen {
    /**
     * All connected screens.
     * @returns An array of HSScreen objects
     */
    function all(): HSScreen[];

    /**
     * The screen that currently contains the focused window, or the screen
     * with the keyboard focus if no window is focused.
     * @returns An HSScreen object or `null` if no main screen can be determined.
     */
    function main(): HSScreen | null;

    /**
     * The primary display — the one that contains the global menu bar.
     * @returns An HSScreen object or `null` if no primary screen can be determined.
     */
    function primary(): HSScreen | null;

    /**
     * Whether the private macOS functions Spaces support relies on could be found. If this is
     * `false`, every Spaces property and function returns an empty or failure result.
     *
     * A `true` result does not guarantee every function works - it only means none of them
     * have been removed. Apple can still change how they behave.
     * @returns `true` if the private SkyLight functions are available, otherwise `false`
     */
    function spacesAvailable(): boolean;

    /**
     * Whether each screen has its own spaces ("Displays have separate Spaces" in System
     * Settings → Desktop & Dock). Hammerspoon expects it to be on, which is macOS's default. If
     * it's off, all screens share one set of spaces.
     * @returns `true` if each screen has its own spaces
     */
    function screensHaveSeparateSpaces(): boolean;

    /**
     * Every space on every screen, screen by screen, each in Mission Control's order. Screens
     * are in the order macOS lists them, which is also the order Mission Control numbers
     * desktops in.
     * @returns An array of HSSpace objects
     */
    function allSpaces(): HSSpace[];

    /**
     * The focused space: the space showing on the screen with keyboard focus
     * @returns The focused HSSpace, or `null` if it can't be found
     */
    function focusedSpace(): HSSpace | null;

    /**
     * Finds a space by its ID
     * @param id The space's ID
     * @returns The HSSpace, or `null` if there's no space with that ID
     */
    function spaceForID(id: number): HSSpace | null;

    /**
     * Finds a space by its UUID. Unlike IDs, macOS keeps space UUIDs across logins, so this
     * is how to find a space you saved in an earlier session.
     * @param uuid The space's UUID
     * @returns The HSSpace, or `null` if there's no space with that UUID
     */
    function spaceForUUID(uuid: string): HSSpace | null;

    /**
     * The names Mission Control shows for each space, such as "Desktop 2" or "Safari". This
     * opens Mission Control briefly to read them, and needs Accessibility permission. For a
     * desktop's number without opening Mission Control, use `HSSpace.desktopNumber`.
     * @returns A Promise that resolves to an object mapping each space's ID to its name, or rejects with the reason they couldn't be read
     */
    function missionControlNames(): Promise<Record<string, string>>;

    /**
     * Opens Mission Control, and keeps it open until `closeMissionControl()`, even across other
     * Spaces operations that use it. Needs Accessibility permission.
     * @returns A Promise that resolves once Mission Control is fully open, or rejects with the reason it couldn't be opened
     */
    function openMissionControl(): Promise<void>;

    /**
     * Closes Mission Control, if it's open. Needs Accessibility permission.
     * @returns A Promise that resolves once Mission Control has fully closed, or rejects with the reason it couldn't be closed
     */
    function closeMissionControl(): Promise<void>;

    /**
     * Put every screen's colours back to macOS's own (its ColorSync settings), undoing all
     * `setGamma()` changes.
     *
     * This also happens when the configuration is reloaded and when Hammerspoon quits.
     */
    function restoreGamma(): void;

    /**
     * Toggles Mission Control, like pressing its key. This returns straight away; use
     * `openMissionControl()` or `closeMissionControl()` to know when it has finished.
     */
    function toggleMissionControl(): void;

    /**
     * Toggles App Exposé (the current app's windows, on every space), like its trackpad gesture
     */
    function toggleAppExpose(): void;

    /**
     * Toggles Launchpad
     */
    function toggleLaunchpad(): void;

    /**
     * Toggles Show Desktop, which moves every window aside to reveal the desktop
     */
    function toggleShowDesktop(): void;

    /**
     * Register a listener for screen events.
     *
     * `"change"` fires whenever the display configuration changes — monitors connected/disconnected, resolution or arrangement changes, or the menu bar moving to a different display. The listener gets no arguments; call all()/main()/primary() inside it to inspect the new configuration.
     *
     * `"spaceChange"` fires whenever a screen switches to a different space. If several screens switch at once, it fires once for each. The listener gets an object with the `screen` that switched (`null` if it has just been disconnected), the space it was showing before (`from`, `null` for a screen that has just been connected), and the space it's showing now (`to`).
     * @param event The event to listen for
     * @param listener Called when the event happens; see above for its argument
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSScreenEvent, listener: (change?: {screen: HSScreen | null, from: HSSpace | null, to: HSSpace}) => void): void;

    /**
     * Remove a previously registered screen event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSScreenEvent, listener: (change?: {screen: HSScreen | null, from: HSSpace | null, to: HSSpace}) => void): void;

    /**
     * Register a listener that fires at most once, the next time a screen event happens. See `on()` for the events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSScreenEvent, listener: (change?: {screen: HSScreen | null, from: HSSpace | null, to: HSSpace}) => void): void;

}

/**
 * An object representing a single display attached to the system.
 *
 * ## Coordinate system
 *
 * All geometry is returned in **Hammerspoon screen coordinates**: the origin `(0, 0)`
 * is at the top-left of the primary display, and `y` increases downward.
 * This matches Hammerspoon v1 and is the inverse of the raw macOS/CoreGraphics convention.
 *
 * ## Examples
 *
 * ```javascript
 * const s = hs.screen.main();
 * console.log(s.name);               // e.g. "Built-in Retina Display"
 * console.log(s.frame.w);            // usable width in points
 *
 * console.log(s.mode.width, s.mode.scale); // e.g. 1440, 2
 *
 * s.desktopImage = "/Users/me/wallpaper.jpg";
 * ```
 */
declare class HSScreen {
    /**
     * Switch to the given display mode.
     *
     * Pass `0` for `scale` or `frequency` to match any value.
     * @param width Horizontal resolution in pixels.
     * @param height Vertical resolution in pixels.
     * @param scale Backing scale factor (e.g. `2` for HiDPI, `1` for non-HiDPI). Pass `0` to ignore.
     * @param frequency Refresh rate in Hz. Pass `0` to ignore.
     * @returns `true` on success.
     */
    setMode(width: number, height: number, scale: number, frequency: number): boolean;

    /**
     * Capture the current contents of this screen as an image.
     *
     * Requires **Screen Recording** permission.
     * @returns Resolves with the captured image, or rejects if the capture fails (e.g. permission denied).
     */
    snapshot(): Promise<HSImage>;

    /**
     * The next screen in `hs.screen.all()` order, wrapping around.
     * @returns An HSScreen object
     */
    next(): HSScreen;

    /**
     * The previous screen in `hs.screen.all()` order, wrapping around.
     * @returns An HSScreen object
     */
    previous(): HSScreen;

    /**
     * The nearest screen whose left edge is at or beyond this screen's right edge, or `null`.
     * @returns An HSScreen object
     */
    toEast(): HSScreen | null;

    /**
     * The nearest screen whose right edge is at or before this screen's left edge, or `null`.
     * @returns An HSScreen object
     */
    toWest(): HSScreen | null;

    /**
     * The nearest screen that is physically above this screen, or `null`.
     * @returns An HSScreen object
     */
    toNorth(): HSScreen | null;

    /**
     * The nearest screen that is physically below this screen, or `null`.
     * @returns An HSScreen object
     */
    toSouth(): HSScreen | null;

    /**
     * Move this screen so its top-left corner is at the given position in global Hammerspoon coordinates.
     * @param x The X coordinate to move to
     * @param y The Y coordinate to move to
     * @returns `true` on success.
     */
    setOrigin(x: number, y: number): boolean;

    /**
     * Designate this screen as the primary display (moves the menu bar here).
     * @returns `true` on success.
     */
    setPrimary(): boolean;

    /**
     * Configure this screen to mirror another screen.
     * @param screen The screen to mirror.
     * @returns `true` on success.
     */
    mirrorOf(screen: HSScreen): boolean;

    /**
     * Stop mirroring, restoring this screen to an independent display.
     * @returns `true` on success.
     */
    mirrorStop(): boolean;

    /**
     * Convert a rect in global Hammerspoon coordinates to coordinates local to this screen.
     *
     * The result origin is relative to this screen's top-left corner.
     * @param rect An `HSRect` in global Hammerspoon coordinates.
     * @returns The rect offset to be relative to this screen's top-left, or `null` if the input is invalid.
     */
    absoluteToLocal(rect: HSRect): HSRect;

    /**
     * Convert a rect in local screen coordinates to global Hammerspoon coordinates.
     * @remarks This uses private macOS APIs to set rotation.
     * @param rect An `HSRect` relative to this screen's top-left corner.
     * @returns The rect in global Hammerspoon coordinates, or `null` if the input is invalid.
     */
    localToAbsolute(rect: HSRect): HSRect;

    /**
     * The current brightness of this display, from `0.0` (darkest) to `1.0` (brightest).
     *
     * Returns `null` if the display does not support software brightness control (e.g.
     * most third-party monitors, which are controlled via DDC rather than software).
     * @returns A number from `0.0` to `1.0`, or `null` if unsupported.
     */
    getBrightness(): number | null;

    /**
     * Set the brightness of this display.
     * @param brightness The desired brightness, from `0.0` (darkest) to `1.0` (brightest).
     * @returns `true` on success, `false` if the display does not support software brightness control.
     */
    setBrightness(brightness: number): boolean;

    /**
     * The colours this screen currently shows white and black as, read from its colour transfer
     * table.
     *
     * Without a `setGamma()` in effect this is normally white `{red: 1, green: 1, blue: 1}` and
     * black `{red: 0, green: 0, blue: 0}`, though a display's ColorSync profile can make it differ.
     * Returns `null` if the display has no transfer table that can be read.
     * @returns The current whitepoint and blackpoint, or `null`.
     */
    getGamma(): HSScreenGamma | null;

    /**
     * Change the colours this screen shows white and black as, by scaling its colour transfer table.
     *
     * Every colour on the screen is scaled between the two: setting `whitepoint` to
     * `{red: 1, green: 0.8, blue: 0.6}` gives the whole picture a warm tint, and setting both to
     * `{red: 0, green: 0, blue: 0}` turns the picture fully black while the display, and the Mac,
     * stay awake. A channel that's left out keeps its default (1 for the whitepoint, 0 for the
     * blackpoint), and values outside `0`–`1` are clamped.
     *
     * macOS resets displays' colours when the display configuration changes or the displays wake,
     * so Hammerspoon applies the setting again after those. It also comes back when this display is
     * disconnected and connected again (it's remembered by the display's `uuid`). It lasts until
     * `hs.screen.restoreGamma()` is called, the configuration is reloaded, or Hammerspoon quits,
     * which all put back macOS's own colours.
     * @param whitepoint The colour to show white as
     * @param blackpoint The colour to show black as; black if omitted
     * @returns `true` if the display accepted the change, otherwise `false`.
     */
    setGamma(whitepoint: HSScreenGammaPoint, blackpoint?: HSScreenGammaPoint | null): boolean;

    /**
     * Adds a desktop to the end of this screen's spaces, by opening Mission Control and
     * clicking its add button. Needs Accessibility permission.
     * @returns A Promise that resolves to the new desktop, or rejects with the reason it couldn't be added
     */
    addSpace(): Promise<HSSpace>;

    /**
     * Returns a plain object describing this screen, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the values of the screen's properties of the same names
     */
    toJSON(): {id: number, name: string, uuid: string, frame: HSRect, fullFrame: HSRect, position: HSPoint, mode: HSScreenMode, rotation: number};

    /**
     * Unique display identifier (matches `CGDirectDisplayID`).
     */
    readonly id: number;

    /**
     * The manufacturer-assigned localized display name.
     */
    readonly name: string;

    /**
     * The display's UUID string.
     */
    readonly uuid: string;

    /**
     * The usable screen area in Hammerspoon coordinates, excluding the menu bar and Dock.
     */
    readonly frame: HSRect;

    /**
     * The full screen area in Hammerspoon coordinates, including menu bar and Dock regions.
     */
    readonly fullFrame: HSRect;

    /**
     * The screen's top-left corner in global Hammerspoon coordinates.
     */
    readonly position: HSPoint;

    /**
     * The currently active display mode.
     */
    readonly mode: HSScreenMode;

    /**
     * All display modes supported by this screen.
     */
    readonly availableModes: HSScreenMode[];

    /**
     * The current screen rotation in degrees (0, 90, 180, or 270).
     *
     * Assign one of `0`, `90`, `180`, or `270` to rotate the display.
     */
    rotation: number;

    /**
     * The URL string of the current desktop background image for this screen, or `null`.
     *
     * Assign a new absolute file path or `file://` URL string to change the wallpaper.
     */
    desktopImage: string | null;

    /**
     * The ambient light level measured by this display's built-in sensor, in lux.
     *
     * Returns `null` if the display does not have an ambient light sensor or if the
     * reading is currently unavailable.
     */
    readonly ambientLight: number | null;

    /**
     * The screen's spaces (its desktops and fullscreen apps), in the order Mission Control shows
     * them. Empty if Spaces are unavailable (see `hs.screen.spacesAvailable()`).
     *
     * This relies on "Displays have separate Spaces" being turned on in System Settings →
     * Desktop & Dock, which is macOS's default. If it's off, all screens share one set of
     * spaces, so every screen reports the same ones.
     */
    readonly spaces: HSSpace[];

    /**
     * The space the screen is showing, or `null` if Spaces are unavailable
     */
    readonly currentSpace: HSSpace | null;

}

/**
 * One space (a desktop, or a fullscreen app's space) on a screen.
 *
 * Get these from a screen (`screen.spaces`, `screen.currentSpace`), a window (`window.spaces`)
 * or `hs.screen` (e.g. `hs.screen.focusedSpace()`); don't create them yourself. An `HSSpace`
 * always reports the space's current state, so there's no need to fetch it again after
 * something changes. If the space is removed, `exists` becomes `false`, its other properties
 * become `null`, and its methods reject.
 *
 * Compare spaces by `id`, not with `===`: two lookups of the same space give two different objects.
 */
declare class HSSpace {
    /**
     * The IDs of the windows on this space, front to back. Only ordinary windows are
     * included (not menus, panels, the menu bar, etc). Windows set to appear on every space are
     * included for every space. Hammerspoon can't make `HSWindow` objects for windows on other
     * spaces, which is why these are IDs.
     * @returns An array of window IDs, empty if the space no longer exists
     */
    windowIDs(): number[];

    /**
     * Switches this space's screen to this space, by opening Mission Control and clicking it.
     * Needs Accessibility permission.
     * @returns A Promise that resolves once the screen is showing this space and Mission Control has closed, or rejects with the reason it couldn't switch
     */
    goto(): Promise<void>;

    /**
     * Removes this desktop, by opening Mission Control and clicking its close button. Any
     * windows on it move to another desktop on the same screen. Needs Accessibility permission.
     *
     * Only desktops can be removed - not fullscreen spaces - and macOS won't remove a screen's
     * only desktop, or the desktop the screen is currently showing.
     * @returns A Promise that resolves once the desktop has gone, or rejects with the reason it couldn't be removed
     */
    remove(): Promise<void>;

    /**
     * A summary of the space, for `JSON.stringify()` and the Console
     * @returns An object with the values of the space's properties of the same names, except `screen`, which is the UUID of its screen
     */
    toJSON(): {id: number, uuid: string | null, type: "desktop" | "fullscreen" | "unknown" | null, screen: string | null, desktopNumber: number | null, isCurrent: boolean, isFocused: boolean};

    /**
     * The space's ID. macOS assigns these, and they last until the space is removed, so a
     * removed and re-added space gets a new ID. They may change when you log out or restart:
     * use `uuid` (with `hs.screen.spaceForUUID()`) to find a space again in a later session.
     */
    readonly id: number;

    /**
     * The space's UUID, which macOS keeps across logins (it's how it remembers which space
     * is which). `null` if the space no longer exists, or if macOS hasn't given it one, which
     * it doesn't for the first desktop of a new user account.
     */
    readonly uuid: string | null;

    /**
     * Whether the space still exists
     */
    readonly exists: boolean;

    /**
     * What kind of space this is: `"desktop"` for an ordinary desktop, `"fullscreen"` for a
     * fullscreen app (or two apps in Split View), or `"unknown"` for a kind of space this
     * version of Hammerspoon doesn't recognise. `null` if the space no longer exists.
     */
    readonly type: string | null;

    /**
     * The screen the space belongs to. Every space belongs to exactly one screen. `null` if
     * the space no longer exists, or its screen has been disconnected.
     *
     * If "Displays have separate Spaces" is turned off, all screens share one set of spaces,
     * which macOS attributes to the primary screen.
     */
    readonly screen: HSScreen | null;

    /**
     * The "Desktop N" number Mission Control shows for this desktop. Mission Control only
     * numbers desktops, and numbers them across all displays in turn, so a second display's
     * first desktop can be "Desktop 3". (When there's only one desktop, Mission Control calls
     * it just "Desktop", but this is still 1.) `null` for a fullscreen space, or if the space
     * no longer exists.
     */
    readonly desktopNumber: number | null;

    /**
     * Whether this is the space its screen is currently showing. Each screen shows one
     * space at a time, so with several screens, several spaces are current.
     */
    readonly isCurrent: boolean;

    /**
     * Whether this is the focused space: the current space of the screen with keyboard focus
     */
    readonly isFocused: boolean;

}

/**
 * A display mode of a screen
 */
interface HSScreenMode {
    /** The width in points */
    width: number;
    /** The height in points */
    height: number;
    /** Pixels per point, e.g. `2` for a Retina mode */
    scale: number;
    /** The refresh rate in Hz, or `0` if the display doesn't report one */
    frequency: number;
}

/**
 * A colour, as the intensity of each channel from `0` to `1`
 */
interface HSScreenGammaPoint {
    /** The red channel */
    red: number;
    /** The green channel */
    green: number;
    /** The blue channel */
    blue: number;
}

/**
 * The colours a screen's white and black are shown as
 */
interface HSScreenGamma {
    /** The colour full-intensity input is shown as */
    whitepoint: HSScreenGammaPoint;
    /** The colour zero-intensity input is shown as */
    blackpoint: HSScreenGammaPoint;
}

/**
 * An event name for `hs.screen.on()`, `hs.screen.off()` and `hs.screen.once()`
 *
 * - `"change"`: The display configuration changed: a display was connected or disconnected, its resolution or arrangement changed, or the menu bar moved to another display
 * - `"spaceChange"`: A screen switched to a different Space
 */
type HSScreenEvent = "change" | "spaceChange";

/**
 * Communicate with devices connected to serial ports (RS-232, USB-serial adapters, etc).
 *
 * IMPORTANT NOTE: This module is not currently very well tested with real hardware. Please provide feedback
 * (positive or negative!) via GitHub Issues.
 *
 * Enumerate available ports with `availablePortNames()`/`availablePortPaths()`, then create a
 * port object with `createPortNamed()`/`createPortAtPath()`. The returned object is not open
 * until you call `open()` on it.
 */
declare namespace hs.serial {
    /**
     * Returns the names of all currently connected serial ports.
     * @returns An array of port name strings (e.g. `"usbserial-1420"`)
     */
    function availablePortNames(): string[];

    /**
     * Returns the device paths of all currently connected serial ports.
     * @returns An array of path strings (e.g. `"/dev/cu.usbserial-1420"`)
     */
    function availablePortPaths(): string[];

    /**
     * Returns IOKit registry details for all currently connected serial ports.
     * @returns An object keyed by port name, whose values are objects containing that port's IOKit registry properties.
     */
    function availablePortDetails(): Record<string, Record<string, any>>;

    /**
     * Creates a serial port object for a port discovered via `availablePortNames()`.
     * @param name The port name, as returned by `availablePortNames()`
     * @returns A new `HSSerialPort`, or `null` if no port with that name is currently connected
     */
    function createPortNamed(name: string): HSSerialPort | null;

    /**
     * Creates a serial port object for an arbitrary device path.
     *
     * Unlike `createPortNamed()`, the path does not need to correspond to a port
     * currently discoverable via IOKit — it is only validated when you call `open()`.
     * @param path The device path (e.g. `"/dev/cu.usbserial-1420"`)
     * @returns A new `HSSerialPort`
     */
    function createPortAtPath(path: string): HSSerialPort;

    /**
     * Register a listener for serial port connection and disconnection events.
     * @param event The event to listen for
     * @param listener Called when a matching serial port event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSSerialEvent, listener: (port: {name: string, path: string}) => void): void;

    /**
     * Remove a previously registered serial port event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSSerialEvent, listener: (port: {name: string, path: string}) => void): void;

    /**
     * Register a listener that fires at most once for a serial port event.
     * @param event The event to listen for
     * @param listener Called the next time a matching event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSSerialEvent, listener: (port: {name: string, path: string}) => void): void;

}

/**
 * A serial port, created via `hs.serial.createPortNamed()` or `hs.serial.createPortAtPath()`.
 *
 * The port is not open until you call `open()`. Configure it (baud rate, data bits, etc.)
 * either before or after opening — configuration changes made while open are applied immediately.
 *
 * Received data, and lifecycle events, are delivered via the callback registered with `setCallback()`.
 */
declare class HSSerialPort {
    /**
     * Opens the port using its current configuration.
     * @remarks An open port, and its callback, stay alive until it's closed, even if you don't keep a reference to it
     * @returns self, for chaining
     */
    open(): HSSerialPort;

    /**
     * Closes the port.
     * @returns self, for chaining
     */
    close(): HSSerialPort;

    /**
     * Sends data through the port.
     *
     * The string is transmitted as raw bytes: each character's code point (0–255) becomes
     * one byte on the wire. This lets you round-trip arbitrary binary data — build the string
     * with `String.fromCharCode()` for non-text payloads.
     * @param value The data to send
     * @returns self, for chaining
     */
    sendData(value: string): HSSerialPort;

    /**
     * Sets the callback invoked for port lifecycle events and received data.
     *
     * The callback receives two arguments: an event type string and a data string.
     * - `"opened"` — the port was opened; data is empty
     * - `"closed"` — the port was closed; data is empty
     * - `"received"` — data arrived; data holds the received bytes (see `sendData()` for encoding)
     * - `"removed"` — the underlying device disappeared; the port is closed automatically
     * - `"error"` — an error occurred; data holds a description
     * @param fn Called on port events
     * @returns self, for chaining
     */
    setCallback(fn: (event: string, data: string) => void): HSSerialPort;

    /**
     * Closes the port and releases all resources. Called automatically during shutdown.
     */
    destroy(): void;

    /**
     * The unique identifier assigned to this port object.
     */
    readonly identifier: string;

    /**
     * The port's name (e.g. `"usbserial-1420"`).
     */
    readonly name: string;

    /**
     * The port's device path (e.g. `"/dev/cu.usbserial-1420"`).
     */
    readonly path: string;

    /**
     * Whether the port is currently open.
     */
    readonly isOpen: boolean;

    /**
     * The baud rate, in bits per second. Default is `115200`.
     *
     * Setting a non-standard value (i.e. not one of 300, 1200, 2400, 4800, 9600, 14400,
     * 19200, 28800, 38400, 57600, 115200, 230400) is rejected unless `allowNonStandardBaudRates`
     * is `true`.
     */
    baudRate: number;

    /**
     * Whether `baudRate` may be set to a value outside the standard set. Default is `false`.
     */
    allowNonStandardBaudRates: boolean;

    /**
     * The number of data bits, 5–8. Default is `8`.
     */
    dataBits: number;

    /**
     * The number of stop bits, 1 or 2. Default is `1`.
     */
    stopBits: number;

    /**
     * The parity mode: `"none"`, `"odd"`, or `"even"`. Default is `"none"`.
     */
    parity: string;

    /**
     * The state of the DTR (Data Terminal Ready) control line. Default is `false`.
     */
    dtr: boolean;

    /**
     * The state of the RTS (Request To Send) control line. Default is `false`.
     */
    rts: boolean;

    /**
     * Whether to use hardware RTS/CTS flow control. Default is `false`.
     */
    usesRTSCTSFlowControl: boolean;

    /**
     * Whether to use hardware DTR/DSR flow control. Default is `false`.
     */
    usesDTRDSRFlowControl: boolean;

    /**
     * Whether data sent with `sendData()` is also delivered back to the callback
     * as a `"received"` event, simulating local echo. Default is `false`.
     */
    shouldEchoReceivedData: boolean;

}

/**
 * An event name for `hs.serial.on()`, `hs.serial.off()` and `hs.serial.once()`
 *
 * - `"added"`: A serial port appeared, e.g. a USB serial adapter was plugged in
 * - `"removed"`: A serial port went away
 */
type HSSerialEvent = "added" | "removed";

/**
 * Share data with other people and apps via macOS sharing services (Mail, Messages,
 * AirDrop, and more).
 *
 * `hs.sharing` wraps `NSSharingService`. Some services from older macOS/Hammerspoon
 * versions are no longer offered here because Apple removed them from the system:
 * Aperture (discontinued in 2015) and the built-in Facebook/Twitter/Sina Weibo/Tencent
 * Weibo/LinkedIn posting and profile-image services (removed in macOS 10.14).
 *
 * Items to share can be plain strings — treated as a web/mailto URL if they parse as
 * one, a file path if they start with `/` or `~` and the file exists, otherwise plain
 * text — or `HSImage` objects.
 *
 * ## Quick start
 *
 * ```js
 * hs.sharing.createShare(hs.sharing.builtinServices.mail)
 *     .setCallback((event) => {
 *         if (event === 'didShare') console.log('Sent!')
 *     })
 *     .shareItems(['Check this out', 'https://www.hammerspoon.org'])
 * ```
 *
 * ## Sharing a file via AirDrop
 *
 * ```js
 * hs.sharing.createShare(hs.sharing.builtinServices.airdrop)
 *     .shareItems(['~/Desktop/photo.jpg'])
 * ```
 *
 * ## Discovering what can handle an item
 *
 * ```js
 * const services = hs.sharing.servicesFor(['https://www.hammerspoon.org'])
 * services.forEach(s => console.log(s.title))
 * ```
 */
declare namespace hs.sharing {
    /**
     * Creates a sharing service for the given name.
     * @param name A service identifier — one of `hs.sharing.builtinServices`'s values
     * @returns An `HSSharingService`, or null if `name` isn't recognized or the service is unavailable on this system
     */
    function createShare(name: string): HSSharingService | null;

    /**
     * Finds every sharing service — built-in and third-party (e.g. Notes, Reminders,
     * installed apps' Share Extensions) — that can handle the given items.
     * @remarks This uses functionality that was deprecated in macOS 13, it may be removed in a future release
     * @param items The items to find services for
     * @returns An array of ready-to-use `HSSharingService` objects
     */
    function servicesFor(items: Array<string|HSImage>): HSSharingService[];

    /**
     * A table of shortcut names for the sharing services that are still functional on
     * modern macOS, mapped to the raw service identifiers `createShare()` expects.
     *
     * | Key | Service |
     * |-----|---------|
     * | `mail` | Compose an email in Mail |
     * | `message` | Compose a message in Messages |
     * | `airdrop` | Send via AirDrop |
     * | `safariReadingList` | Add to Safari's Reading List |
     * | `photos` | Add to the Photos library |
     * | `desktopPicture` | Use as the desktop picture |
     */
    const builtinServices: Record<string, string>;

}

/**
 * A configured sharing service, wrapping `NSSharingService`.
 *
 * Create instances via `hs.sharing.createShare()` or `hs.sharing.servicesFor()`.
 * Configure with `setCallback()`, `recipients`, and `subject` as needed, then call
 * `shareItems()`.
 */
declare class HSSharingService {
    /**
     * Checks whether this service can share the given items.
     *
     * Items may be strings (treated as a web/mailto URL if they parse as one, a file
     * path if they start with `/` or `~` and the file exists, otherwise plain text) or
     * `HSImage` objects.
     * @remarks Unsupported items will be ignored
     * @param items The items to check
     * @returns true if this service can share all of the given items
     */
    canShareItems(items: Array<string|HSImage>): boolean;

    /**
     * Attempts to share the given items with this service.
     *
     * If the service cannot handle the items, this logs a warning and returns `false`
     * without doing anything further. Otherwise the share is started; it is asynchronous
     * — use `setCallback()` to find out when it completes.
     * @remarks Unsupported items will be ignored. A share that has started, and its callback, stay alive until it succeeds or fails, even if you don't keep a reference to it
     * @param items The items to share
     * @returns true if the share was started
     */
    shareItems(items: Array<string|HSImage>): boolean;

    /**
     * Registers a callback for share lifecycle events.
     *
     * The callback is called with:
     * - `event` (string): one of `"willShare"`, `"didShare"`, `"didFail"`
     * - `items` (array): the items involved
     * - `error` (string, `"didFail"` only): a description of the failure
     * @param fn Called with the lifecycle event name, items, and optional error message
     * @returns this share object, for chaining
     */
    setCallback(fn: (event: string, items: any[], error?: string) => void): HSSharingService;

    /**
     * A unique identifier for this share object (UUID string).
     */
    readonly identifier: string;

    /**
     * The user-visible title of the service, e.g. "Mail" or "AirDrop".
     */
    readonly title: string;

    /**
     * The service's icon.
     */
    readonly image: HSImage;

    /**
     * An alternate icon for the service, if one is provided, otherwise null.
     */
    readonly alternateImage: HSImage | null;

    /**
     * Recipients (e.g. email addresses) for services that support them, such as Mail or Messages.
     */
    recipients: string[];

    /**
     * The subject line, for services that support one, such as Mail.
     */
    subject: string;

    /**
     * The message body, populated once the share is in progress. Empty until then.
     */
    readonly messageBody: string | null;

    /**
     * A permanent link to the shared content, if the service provides one. Populated once
     * the share is in progress; otherwise null.
     */
    readonly permanentLink: string | null;

    /**
     * The account name used to perform the share, if applicable. Populated once the share
     * is in progress; otherwise null.
     */
    readonly accountName: string | null;

    /**
     * File paths of any attachments included in the share, populated once the share
     * completes. Empty until then.
     */
    readonly attachments: string[];

}

/**
 * Run and interact with macOS Shortcuts from JavaScript.
 *
 * This module bridges to the Shortcuts app, letting you enumerate available
 * shortcuts and run them from your Hammerspoon configuration.
 *
 * ## Listing shortcuts
 * ```js
 * const all = hs.shortcuts.list()
 * all.forEach(s => console.log(s.name + " (accepts input: " + s.acceptsInput + ")"))
 * ```
 *
 * ## Running a shortcut
 * ```js
 * hs.shortcuts.run("My Shortcut").then(output => {
 *     if (output) console.log("Output: " + output)
 * }).catch(err => console.log("Error: " + err))
 * ```
 *
 * ## Opening a shortcut for editing
 * ```js
 * hs.shortcuts.open("My Shortcut")
 * ```
 */
declare namespace hs.shortcuts {
    /**
     * Returns an array of all available shortcuts.
     *
     * The shortcuts are read from Shortcuts Events, so Hammerspoon needs the Automation
     * permission for it; macOS asks the first time. An empty array means there are no
     * shortcuts: when they can't be read (the permission is denied, or nobody answers its
     * prompt within 2 minutes), `list()` throws instead.
     * @returns The shortcuts
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function list(): {
        /** The display name of the shortcut */
        name: string;
        /** A UUID uniquely identifying the shortcut */
        id: string;
        /** Whether the shortcut expects input when run */
        acceptsInput: boolean;
        /** How many actions the shortcut contains */
        actionCount: number;
    }[];

    /**
     * Runs a Shortcuts shortcut by name and returns any output.
     *
     * Executes the shortcut in the background via the `shortcuts` CLI tool.
     * If the shortcut produces output (via a "Stop and Output" action), the
     * Promise resolves with that string. If the shortcut produces no output,
     * the Promise resolves with `null`. The Promise rejects if the shortcut
     * cannot be found or exits with a non-zero status.
     * @param name The exact display name of the shortcut to run.
     * @returns A Promise resolving to the shortcut output string, or `null` if the shortcut produced no output.
     */
    function run(name: string): Promise<string|null>;

    /**
     * Opens a shortcut in the Shortcuts app for viewing or editing.
     *
     * Uses the `shortcuts://open-shortcut` URL scheme to bring Shortcuts to
     * the foreground and navigate directly to the named shortcut.
     * @param name The display name of the shortcut to open.
     */
    function open(name: string): void;

}

/**
 * Module for communicating over raw TCP, UDP and Unix domain sockets.
 *
 * `hs.socket.create()` makes a stream socket, which can connect to a TCP server or Unix domain
 * socket (optionally over TLS), or listen for incoming connections. `hs.socket.createUDP()`
 * makes a UDP socket, which can send and receive datagrams, including broadcasts.
 * `hs.socket.createUnixDatagram()` makes a Unix domain datagram socket, which exchanges
 * datagrams with other programs on this Mac through a socket file.
 *
 * Sockets report everything through a single callback, set with `setCallback()`. Received data
 * is delivered as a `Uint8Array`; `hs.socket.decodeText()` turns it into a string.
 *
 * ## TCP client
 *
 * ```js
 * hs.socket.create().setCallback((event, sock, data) => {
 *     if (event === "connected") sock.write("GET / HTTP/1.0\r\nHost: example.com\r\n\r\n").readUntil("\r\n\r\n")
 *     if (event === "data") console.log(hs.socket.decodeText(data))
 *     if (event === "error") console.error(data)
 * }).connect("example.com", 80)
 * ```
 *
 * ## TCP server
 *
 * Each connection a listening socket accepts arrives as a new socket, with the same callback.
 *
 * ```js
 * const server = hs.socket.create().setCallback((event, sock, data) => {
 *     if (event === "connection") data.readUntil("\n")
 *     if (event === "data") sock.write("You said: " + hs.socket.decodeText(data)).readUntil("\n")
 * }).listen(9000)
 * ```
 *
 * ## UDP
 *
 * ```js
 * const udp = hs.socket.createUDP().setCallback((event, sock, data, address) => {
 *     if (event === "data") console.log(address.host + ": " + hs.socket.decodeText(data))
 * }).bind(9999).receive()
 * udp.send("hello", "127.0.0.1", 9999)
 * ```
 *
 * ## Unix domain datagrams
 *
 * For example, to receive messages from Karabiner-Elements' `send_user_command`:
 *
 * ```js
 * globalThis.karabiner = hs.socket.createUnixDatagram().setCallback((event, sock, data) => {
 *     if (event === "data") console.log(JSON.parse(hs.socket.decodeText(data)))
 * }).bind("/tmp/hammerspoon-karabiner.sock").receive()
 * ```
 */
declare namespace hs.socket {
    /**
     * Creates a TCP or Unix domain stream socket. It does nothing until you connect it or make
     * it listen.
     * @returns A new `HSSocket`.
     */
    function create(): HSSocket;

    /**
     * Creates a UDP socket.
     * @returns A new `HSUDPSocket`.
     */
    function createUDP(): HSUDPSocket;

    /**
     * Creates a Unix domain datagram socket.
     * @returns A new `HSUnixDatagramSocket`.
     */
    function createUnixDatagram(): HSUnixDatagramSocket;

    /**
     * Decodes bytes as UTF-8 text.
     *
     * Data from `readBytes()` or `readAvailable()` can end part-way through a multi-byte
     * character, whose remaining bytes arrive in the next read. Such bytes aren't valid UTF-8 on
     * their own, so join the reads' bytes before decoding them, or use `readUntil()` with a
     * delimiter, whose data always ends with a complete character.
     * @param bytes The bytes to decode, e.g. the data from a `"data"` event.
     * @param lossy `true` to replace invalid or incomplete UTF-8 with the replacement character (U+FFFD) instead of returning `null`. Defaults to `false`.
     * @returns The text, or `null` if the bytes aren't valid UTF-8 (including when they end part-way through a character) and `lossy` isn't `true`.
     */
    function decodeText(bytes: Uint8Array | ArrayBuffer, lossy?: boolean): string | null;

    /**
     * The connect timeout, in seconds, that new stream sockets start with (see
     * `HSSocket.connectTimeout`). 0 means no timeout, which is the default.
     */
    let connectTimeout: number;

    /**
     * The read timeout, in seconds, that new stream sockets start with (see
     * `HSSocket.readTimeout`). 0 means no timeout, which is the default.
     */
    let readTimeout: number;

}

/**
 * A TCP or Unix domain stream socket, created by `hs.socket.create()`.
 *
 * A socket can either connect to a server (`connect()`/`connectUnix()`) or listen for incoming
 * connections (`listen()`/`listenUnix()`). Each connection a listening socket accepts is handed
 * to its callback as a new `HSSocket`, which inherits the listening socket's callback.
 *
 * Reading is request-driven: queue a read with `readUntil()`, `readBytes()` or
 * `readAvailable()`, and the callback receives a `"data"` event once that read can be
 * satisfied. Data that arrives before you ask for it is buffered. Reads can be queued before
 * the socket connects, and each one carries an optional numeric tag that is passed back to the
 * callback, so a single callback can tell a protocol's reads apart (e.g. a header and a body).
 *
 * Received data is delivered as a `Uint8Array`. Use `hs.socket.decodeText()` to turn it into a
 * string.
 *
 * Do not instantiate `HSSocket` directly - use `hs.socket.create()`.
 */
declare class HSSocket {
    /**
     * Sets the callback that receives this socket's events.
     *
     * The callback receives the event name, the socket, and event-specific arguments:
     * - `"connected"` - `connect()`/`connectUnix()` succeeded.
     * - `"listening"` - `listen()`/`listenUnix()` succeeded, and `localPort` is now set.
     * - `"connection"` - a listening socket accepted a connection; the third argument is the new
     *   `HSSocket`, which has the same callback. Queue a read on it to start receiving.
     * - `"data"` - a read completed; the third argument is a `Uint8Array` and the fourth is the
     *   read's tag.
     * - `"error"` - something went wrong; the third argument is a description. If it ended the
     *   connection, a `"disconnected"` event follows.
     * - `"disconnected"` - the connection closed, or the socket stopped listening, for any
     *   reason, including calling `disconnect()`. Data received that no read had asked for yet
     *   is discarded.
     *
     * An `"error"` event on its own never changes the socket's state: errors such as calling
     * `connect()` on a socket that is already connecting, or writing to an idle socket, leave it
     * as it was. Every connection that ends, and every listening socket that stops, gets a
     * `"disconnected"` event, after the `"error"` that caused it, if any. So reconnecting belongs
     * in the `"disconnected"` handler, not the `"error"` one.
     *
     * When the peer closes the connection, data already received for the first queued read is
     * delivered to it in a last `"data"` event, before `"disconnected"`, even though the read
     * isn't satisfied: it may be missing its delimiter, or be shorter than asked for. This is
     * how to receive the end of a stream that the peer ends by closing, such as an HTTP/1.0
     * response body.
     * @param callback The event handler, or `null` to remove it.
     * @returns The socket, for chaining.
     */
    setCallback(callback: ((event: "connected" | "listening" | "connection" | "data" | "error" | "disconnected", socket: HSSocket, data?: Uint8Array | HSSocket | string, tag?: number) => void) | null): HSSocket;

    /**
     * Connects to a TCP server. The callback receives `"connected"` once the connection is
     * ready, or `"error"` if it fails.
     * @remarks A connected socket, and its callback, stay alive until it disconnects, even if you don't keep a reference to it
     * @param host The host name or IP address to connect to.
     * @param port The TCP port to connect to.
     * @returns The socket, for chaining.
     */
    connect(host: string, port: number): HSSocket;

    /**
     * Connects to a Unix domain socket. The callback receives `"connected"` once the connection
     * is ready, or `"error"` if it fails.
     * @remarks A connected socket, and its callback, stay alive until it disconnects, even if you don't keep a reference to it
     * @param path The path of the Unix domain socket.
     * @returns The socket, for chaining.
     */
    connectUnix(path: string): HSSocket;

    /**
     * Listens for incoming TCP connections. The callback receives `"listening"` once the socket
     * is ready, then `"connection"` for each client that connects.
     *
     * By default the socket listens on all network interfaces. Pass one of this Mac's IP
     * addresses to accept connections only on that address (and so only on the interface that
     * has it), e.g. `"127.0.0.1"` to accept connections only from this Mac. Use
     * `hs.network.addresses()` to find an interface's addresses.
     * If the interface's address can change (e.g. it comes from DHCP), watch
     * `State:/Network/Interface/<name>/IPv4` with `hs.network.configurationWatcher()` and listen again
     * when it does.
     * @remarks A listening socket, and its callback, stay alive until it stops listening, even if you don't keep a reference to it
     * @param port The TCP port to listen on, or 0 to let the system choose one (see `localPort`).
     * @param address A local IPv4 or IPv6 address to listen on. Defaults to all addresses.
     * @returns The socket, for chaining.
     */
    listen(port: number, address?: string | null): HSSocket;

    /**
     * Listens for incoming connections on a Unix domain socket. A stale socket file left at
     * `path` is replaced, and the file is removed when the socket stops listening.
     * @remarks A listening socket, and its callback, stay alive until it stops listening, even if you don't keep a reference to it
     * @param path The path to create the Unix domain socket at.
     * @returns The socket, for chaining.
     */
    listenUnix(path: string): HSSocket;

    /**
     * Makes the next `connect()` use TLS. The server's certificate is checked against the
     * system's trusted certificates and against `peerName`, or the host passed to `connect()`.
     * @param peerName The name the server's certificate must match, if it differs from the host you connect to.
     * @param allowUntrusted `true` to accept any certificate, e.g. a self-signed one. This makes the connection vulnerable to interception, so only use it for testing.
     * @returns The socket, for chaining.
     */
    enableTLS(peerName?: string | null, allowUntrusted?: boolean): HSSocket;

    /**
     * Makes the next `listen()` use TLS, presenting the certificate and private key stored in a
     * PKCS#12 (`.p12`) file. If the file can't be loaded, `listen()` reports an error instead of
     * listening without encryption.
     *
     * A PKCS#12 file can be exported from Keychain Access, or made from a certificate and key
     * with `openssl pkcs12 -export -in cert.pem -inkey key.pem -out server.p12`.
     * @remarks TLS isn't supported on Unix domain sockets, so `listenUnix()` reports an error if this has been called
     * @param path The path to the PKCS#12 file.
     * @param passphrase The passphrase protecting the file. Defaults to an empty passphrase.
     * @returns The socket, for chaining.
     */
    enableServerTLS(path: string, passphrase?: string | null): HSSocket;

    /**
     * Makes the next `listen()` use TLS, presenting a certificate and private key (an identity)
     * from the keychain: one stored with `hs.keychain.importIdentity()` under `name`, or else one
     * in your login keychain whose certificate is called `name`, as Keychain Access shows it
     * (usually the certificate's common name). If there's no such identity, `listen()` reports an
     * error instead of listening without encryption.
     * @remarks For an identity in your login keychain, macOS may ask for permission to use the private key the first time a client connects TLS isn't supported on Unix domain sockets, so `listenUnix()` reports an error if this has been called
     * @param name The name of the identity, e.g. `"myhost.local"`.
     * @returns The socket, for chaining.
     */
    enableServerTLSFromKeychain(name: string): HSSocket;

    /**
     * Queues a read that completes once `delimiter` arrives. The callback receives the data up
     * to and including the delimiter.
     * @param delimiter The text that ends the read, e.g. `"\n"`. It is matched as UTF-8 bytes.
     * @param tag A number passed back to the callback with the data. Defaults to 0.
     * @returns The socket, for chaining.
     */
    readUntil(delimiter: string, tag?: number): HSSocket;

    /**
     * Queues a read that completes once exactly `length` bytes have arrived.
     * @param length The number of bytes to read.
     * @param tag A number passed back to the callback with the data. Defaults to 0.
     * @returns The socket, for chaining.
     */
    readBytes(length: number, tag?: number): HSSocket;

    /**
     * Queues a read that completes with whatever data is available, as soon as there is any.
     * @param tag A number passed back to the callback with the data. Defaults to 0.
     * @returns The socket, for chaining.
     */
    readAvailable(tag?: number): HSSocket;

    /**
     * Sends text over the connection, encoded as UTF-8. Writes are sent in order, and can be
     * made before the connection is ready.
     * @param text The text to send.
     * @returns The socket, for chaining.
     */
    write(text: string): HSSocket;

    /**
     * Sends raw bytes over the connection.
     * @param bytes The bytes to send. Any typed array is accepted.
     * @returns The socket, for chaining.
     */
    writeBytes(bytes: Uint8Array | ArrayBuffer): HSSocket;

    /**
     * Closes the connection after sending any data already written, or stops listening. A
     * listening socket also disconnects every client it accepted. Queued reads, and data received
     * that no read has asked for yet, are discarded.
     *
     * The socket can be connected or listen again afterwards.
     * @remarks The callback receives `"disconnected"` (for this socket, and for each client of a listening socket) before `disconnect()` returns, so update any state the handler relies on before calling it
     * @returns The socket, for chaining.
     */
    disconnect(): HSSocket;

    /**
     * Disconnects the socket and releases its callback. Unlike `disconnect()`, the callback isn't
     * called.
     */
    destroy(): void;

    /**
     * A unique identifier for this socket (UUID string).
     */
    readonly identifier: string;

    /**
     * Whether the socket is currently connected to a peer.
     */
    readonly isConnected: boolean;

    /**
     * What the socket is doing.
     */
    readonly state: "idle" | "connecting" | "connected" | "listening";

    /**
     * Whether the socket is currently listening for incoming connections.
     */
    readonly isListening: boolean;

    /**
     * Whether the socket's connection is encrypted with TLS.
     */
    readonly isSecure: boolean;

    /**
     * The host of the connected peer, or `null` if the socket isn't connected over TCP.
     */
    readonly remoteHost: string | null;

    /**
     * The port of the connected peer, or 0 if the socket isn't connected over TCP.
     */
    readonly remotePort: number;

    /**
     * The local address of the connection, or `null` if the socket isn't connected over TCP.
     */
    readonly localHost: string | null;

    /**
     * The local port of the connection, or the port a listening socket is listening on. 0 if
     * neither applies, including while a listener is still starting up.
     */
    readonly localPort: number;

    /**
     * The path of the Unix domain socket this socket is connected to or listening on, or
     * `null` if it isn't using a Unix domain socket.
     */
    readonly unixPath: string | null;

    /**
     * The connections a listening socket has accepted that are still connected.
     */
    readonly clients: HSSocket[];

    /**
     * How long, in seconds, connecting may take, including any TLS handshake. When it expires,
     * the callback receives an `"error"` event and the socket disconnects. 0 (or any negative
     * number) means no timeout. Defaults to `hs.socket.connectTimeout`.
     */
    connectTimeout: number;

    /**
     * How long, in seconds, a queued read may wait with no data arriving. The timer runs only
     * while a read is queued, and restarts whenever data arrives, so a slow but steady transfer
     * doesn't time out, and nor does a connection that's quiet while no read is queued. When it
     * expires, the callback receives an `"error"` event and the socket disconnects. 0 (or any
     * negative number) means no timeout. Defaults to `hs.socket.readTimeout`.
     * @remarks Protocols where the peer can stay quiet for a long time while a read is queued (e.g. waiting for the next line of a notification stream) usually want no read timeout
     */
    readTimeout: number;

}

/**
 * A UDP socket, created by `hs.socket.createUDP()`.
 *
 * A UDP socket can send datagrams to any host, or be connected to a single peer, and can
 * receive datagrams once it has a local port: either one chosen with `bind()`, or one the system
 * assigns when it first connects or sends.
 *
 * IPv4 and IPv6 are both supported, using a separate system socket for each.
 *
 * Do not instantiate `HSUDPSocket` directly - use `hs.socket.createUDP()`.
 */
declare class HSUDPSocket {
    /**
     * Sets the callback that receives this socket's events.
     *
     * The callback receives the event name, the socket, and event-specific arguments:
     * - `"data"` - a datagram arrived; the third argument is a `Uint8Array` and the fourth is the
     *   sender's address, as `{host, port, family}`, where family is `"ipv4"` or `"ipv6"`.
     * - `"connected"` - `connect()` succeeded; the fourth argument is the peer's address.
     * - `"error"` - something went wrong; the third argument is a description.
     * @param callback The event handler, or `null` to remove it.
     * @returns The socket, for chaining.
     */
    setCallback(callback: ((event: "data" | "connected" | "error", socket: HSUDPSocket, data?: Uint8Array | string | null, address?: {host: string, port: number, family: string}) => void) | null): HSUDPSocket;

    /**
     * Binds the socket to a local port, so it can receive datagrams sent to that port. Call it
     * before `connect()` or sending.
     *
     * By default the socket binds on all network interfaces. Pass one of this Mac's IP addresses
     * to bind only to that address (and so only to the interface that has it). Use
     * `hs.network.addresses()` to find an interface's addresses.
     * If the interface's address can change (e.g. it comes from DHCP), watch
     * `State:/Network/Interface/<name>/IPv4` with `hs.network.configurationWatcher()` and bind again
     * when it does.
     * @remarks A socket bound to an address only uses that address's family (IPv4 or IPv6), and doesn't receive broadcasts
     * @param port The UDP port to bind to, or 0 to let the system choose one (see `localPort`).
     * @param address A local IPv4 or IPv6 address to bind to, e.g. `"127.0.0.1"` or `"192.168.1.20"`. Defaults to all addresses.
     * @returns The socket, for chaining.
     */
    bind(port: number, address?: string | null): HSUDPSocket;

    /**
     * Connects the socket to a single peer. Afterwards, `send()` needs no host and port, and only
     * datagrams from that peer are received. The callback receives `"connected"` once the host
     * has been looked up.
     * @param host The host name or IP address of the peer.
     * @param port The peer's UDP port.
     * @returns The socket, for chaining.
     */
    connect(host: string, port: number): HSUDPSocket;

    /**
     * Sends text, encoded as UTF-8, as one datagram.
     * @param text The text to send.
     * @param host The host name or IP address to send to. Omit it if the socket is connected.
     * @param port The UDP port to send to. Omit it if the socket is connected.
     * @returns The socket, for chaining.
     */
    send(text: string, host?: string | null, port?: number): HSUDPSocket;

    /**
     * Sends raw bytes as one datagram.
     * @param bytes The bytes to send. Any typed array is accepted.
     * @param host The host name or IP address to send to. Omit it if the socket is connected.
     * @param port The UDP port to send to. Omit it if the socket is connected.
     * @returns The socket, for chaining.
     */
    sendBytes(bytes: Uint8Array | ArrayBuffer, host?: string | null, port?: number): HSUDPSocket;

    /**
     * Starts delivering every datagram that arrives to the callback, until `pause()` or
     * `close()`. The socket must have a local port first (see `bind()`).
     * @remarks A receiving socket, and its callback, stay alive until it stops receiving, even if you don't keep a reference to it
     * @returns The socket, for chaining.
     */
    receive(): HSUDPSocket;

    /**
     * Delivers the next datagram that arrives to the callback, then stops receiving.
     * @remarks A receiving socket, and its callback, stay alive until it stops receiving, even if you don't keep a reference to it
     * @returns The socket, for chaining.
     */
    receiveOne(): HSUDPSocket;

    /**
     * Stops receiving datagrams. Datagrams that arrive meanwhile are queued by the system (up to
     * its buffer size) and delivered once you receive again.
     * @returns The socket, for chaining.
     */
    pause(): HSUDPSocket;

    /**
     * Closes the socket immediately, discarding any sends still waiting for a host lookup. The
     * socket can be bound, connected or used to send again afterwards.
     * @returns The socket, for chaining.
     */
    close(): HSUDPSocket;

    /**
     * Closes the socket and releases its callback.
     */
    destroy(): void;

    /**
     * A unique identifier for this socket (UUID string).
     */
    readonly identifier: string;

    /**
     * Whether the socket has been bound to a local port with `bind()`.
     */
    readonly isBound: boolean;

    /**
     * Whether the socket is connected to a single peer with `connect()`.
     */
    readonly isConnected: boolean;

    /**
     * Whether the socket is currently receiving datagrams.
     */
    readonly isReceiving: boolean;

    /**
     * The local port the socket is using, or 0 if it doesn't have one yet.
     */
    readonly localPort: number;

    /**
     * Whether the socket may send to broadcast addresses (e.g. `255.255.255.255`). Defaults to
     * `false`. Broadcasts are IPv4 only.
     */
    broadcast: boolean;

    /**
     * Whether other sockets may bind to the same port, e.g. so several programs can receive the
     * same broadcasts. Defaults to `false`. Set it before calling `bind()`.
     */
    reusePort: boolean;

    /**
     * Whether the socket uses IPv4. Defaults to `true`. Set it before the socket binds,
     * connects or sends.
     */
    ipv4Enabled: boolean;

    /**
     * Whether the socket uses IPv6. Defaults to `true`. Set it before the socket binds,
     * connects or sends.
     */
    ipv6Enabled: boolean;

}

/**
 * A Unix domain datagram socket, created by `hs.socket.createUnixDatagram()`.
 *
 * A Unix domain datagram socket exchanges messages with other programs on this Mac through a
 * socket file. Each message arrives whole, as one `"data"` event. Other programs can only send
 * to it once it has been bound to a path with `bind()`, which creates the socket file there.
 *
 * This is what tools such as Karabiner-Elements' `send_user_command` send to.
 *
 * Do not instantiate `HSUnixDatagramSocket` directly - use `hs.socket.createUnixDatagram()`.
 */
declare class HSUnixDatagramSocket {
    /**
     * Sets the callback that receives this socket's events.
     *
     * The callback receives the event name, the socket, and event-specific arguments:
     * - `"data"` - a datagram arrived; the third argument is a `Uint8Array` and the fourth is the
     *   sender's address, as `{path}`, or `null` if the sender's socket isn't bound to a path
     *   (so it can't be replied to).
     * - `"connected"` - `connect()` succeeded; the fourth argument is the peer's address.
     * - `"error"` - something went wrong; the third argument is a description.
     * @param callback The event handler, or `null` to remove it.
     * @returns The socket, for chaining.
     */
    setCallback(callback: ((event: "data" | "connected" | "error", socket: HSUnixDatagramSocket, data?: Uint8Array | string | null, address?: {path: string} | null) => void) | null): HSUnixDatagramSocket;

    /**
     * Binds the socket to a path, creating a socket file there that other programs can send
     * datagrams to. Call it before `connect()` or sending.
     *
     * A stale socket file left at the path by a socket that has gone is replaced, but binding
     * fails if another socket is still using it. `close()` removes the socket file.
     * @param path The path to create the socket file at, at most 103 bytes long, e.g. `"/tmp/hammerspoon.sock"`.
     * @returns The socket, for chaining.
     */
    bind(path: string): HSUnixDatagramSocket;

    /**
     * Connects the socket to a single peer. Afterwards, `send()` needs no path, and only
     * datagrams from that peer are received. The callback receives `"connected"` straight away.
     * @param path The path of the peer's socket file.
     * @returns The socket, for chaining.
     */
    connect(path: string): HSUnixDatagramSocket;

    /**
     * Sends text, encoded as UTF-8, as one datagram.
     * @param text The text to send.
     * @param path The path of the socket file to send to. Omit it if the socket is connected.
     * @returns The socket, for chaining.
     */
    send(text: string, path?: string | null): HSUnixDatagramSocket;

    /**
     * Sends raw bytes as one datagram.
     * @param bytes The bytes to send. Any typed array is accepted.
     * @param path The path of the socket file to send to. Omit it if the socket is connected.
     * @returns The socket, for chaining.
     */
    sendBytes(bytes: Uint8Array | ArrayBuffer, path?: string | null): HSUnixDatagramSocket;

    /**
     * Starts delivering every datagram that arrives to the callback, until `pause()` or
     * `close()`. The socket must be bound first (see `bind()`).
     * @remarks A receiving socket, and its callback, stay alive until it stops receiving, even if you don't keep a reference to it
     * @returns The socket, for chaining.
     */
    receive(): HSUnixDatagramSocket;

    /**
     * Delivers the next datagram that arrives to the callback, then stops receiving.
     * @remarks A receiving socket, and its callback, stay alive until it stops receiving, even if you don't keep a reference to it
     * @returns The socket, for chaining.
     */
    receiveOne(): HSUnixDatagramSocket;

    /**
     * Stops receiving datagrams. Datagrams that arrive meanwhile are queued by the system (up to
     * its buffer size) and delivered once you receive again.
     * @returns The socket, for chaining.
     */
    pause(): HSUnixDatagramSocket;

    /**
     * Closes the socket immediately, and removes its socket file if it's bound. The socket can
     * be bound, connected or used to send again afterwards.
     * @returns The socket, for chaining.
     */
    close(): HSUnixDatagramSocket;

    /**
     * Closes the socket and releases its callback.
     */
    destroy(): void;

    /**
     * A unique identifier for this socket (UUID string).
     */
    readonly identifier: string;

    /**
     * Whether the socket has been bound to a path with `bind()`.
     */
    readonly isBound: boolean;

    /**
     * Whether the socket is connected to a single peer with `connect()`.
     */
    readonly isConnected: boolean;

    /**
     * Whether the socket is currently receiving datagrams.
     */
    readonly isReceiving: boolean;

    /**
     * The path the socket is bound to, or `null` if it isn't bound.
     */
    readonly localPath: string | null;

    /**
     * The path of the peer the socket is connected to, or `null` if it isn't connected.
     */
    readonly peerPath: string | null;

}

/**
 * Play audio from files on disk or from the system's built-in sound library.
 */
declare namespace hs.sound {
    /**
     * Loads an audio file from the given path and returns a sound object.
     * Returns `null` if the file cannot be loaded.
     * @param path The absolute path to an audio file (AIFF, WAV, MP3, CAF, etc.).
     * @returns An `HSSound` object, or `null` on failure.
     */
    function fromFile(path: string): HSSound | null;

    /**
     * Creates a sound object for a built-in system sound by name.
     * Returns `null` if no sound with that name can be found.
     * Use `hs.sound.systemSounds()` to discover available names.
     * @param name The name of a system sound, e.g. `"Basso"` or `"Glass"`.
     * @returns An `HSSound` object, or `null` on failure.
     */
    function named(name: string): HSSound | null;

    /**
     * Returns a sorted array of all available system sound names.
     * These names can be passed directly to `hs.sound.named()`.
     * Scans `/System/Library/Sounds`, `/Library/Sounds`, and `~/Library/Sounds`.
     * @returns A sorted array of sound name strings.
     */
    function systemSounds(): string[];

}

/**
 * An object representing an audio sound that can be played, paused, and stopped.
 * Create instances using `hs.sound.fromFile()` or `hs.sound.named()`.
 */
declare class HSSound {
    /**
     * Starts playback from the current position.
     * @remarks A playing sound plays to the end, and its callback fires, even if you don't keep a reference to it
     * @returns This sound object, for chaining.
     */
    play(): HSSound;

    /**
     * Pauses playback, preserving the current position.
     * @returns This sound object, for chaining.
     */
    pause(): HSSound;

    /**
     * Resumes playback from a paused position.
     * @returns This sound object, for chaining.
     */
    resume(): HSSound;

    /**
     * Stops playback. The playback position is not reset.
     * @returns This sound object, for chaining.
     */
    stop(): HSSound;

    /**
     * Sets a function to be called when playback finishes.
     * The callback receives two arguments: the sound object and a boolean — `true` if the
     * sound completed naturally, `false` if it was stopped before finishing.
     * @param callback A function called when playback ends.
     * @returns This sound object, for chaining.
     */
    setCallback(callback: (sound: HSSound, didFinish: boolean) => void): HSSound;

    /**
     * Removes the completion callback previously set with `setCallback()`.
     * @returns This sound object, for chaining.
     */
    removeCallback(): HSSound;

    /**
     * Stops playback and releases all resources held by this sound.
     * After calling `destroy()` the sound object should not be used.
     */
    destroy(): void;

    /**
     * A unique identifier for this sound object.
     */
    readonly identifier: string;

    /**
     * The name of this sound. System sounds loaded by name return their name; file-based sounds return `null`.
     */
    readonly name: string | null;

    /**
     * The total duration of the sound in seconds.
     */
    readonly duration: number;

    /**
     * The current playback position in seconds. Assign a value to seek to that position.
     */
    currentTime: number;

    /**
     * The playback volume, from `0.0` (silent) to `1.0` (full volume).
     */
    volume: number;

    /**
     * Whether the sound loops when it reaches the end. Defaults to `false`.
     */
    loops: boolean;

    /**
     * Whether the sound is currently playing.
     */
    readonly isPlaying: boolean;

}

/**
 * Speak text aloud with the system's text-to-speech voices, and send announcements to VoiceOver.
 *
 * `hs.speech.speak()` queues speech on a shared speaker, so quick messages are spoken one after
 * another rather than over each other. Call `hs.speech.stop()` to silence it and clear the queue.
 * For independent queues with their own voice and rate, create speakers with `hs.speech.create()`.
 *
 * Voices, including enhanced and premium ones, are downloaded in
 * **System Settings → Accessibility → Spoken Content → System Voice → Manage Voices**.
 * Personal Voices, which sound like the user, are listed and can be spoken with once
 * `hs.permissions.requestPersonalVoice()` has been granted.
 *
 * ## Quick start
 *
 * ```js
 * hs.speech.speak("Hello from Hammerspoon")
 *
 * // Wait for speech to finish
 * hs.speech.speak("Battery low").then(finished => console.log("Done: " + finished))
 *
 * // Interrupt whatever is being said
 * hs.speech.stop()
 * hs.speech.speak("Urgent message")
 *
 * // If VoiceOver is running, have it speak in the user's VoiceOver voice
 * // (see announce() for the VoiceOver settings this needs)
 * if (hs.speech.isVoiceOverRunning) hs.speech.announce("Build finished")
 * ```
 */
declare namespace hs.speech {
    /**
     * Queues text to be spoken by the shared speaker. Speech queued by earlier calls is spoken first.
     * @remarks Queued speech is spoken to the end even if you don't keep the returned Promise
     * @param text The text to speak.
     * @param options How to speak this text.
     * @returns Resolves to `true` when the text has been spoken, or `false` if it was interrupted by `stop()`. Rejects if an option is invalid, such as an unknown voice
     */
    function speak(text: string, options?: HSSpeechOptions): Promise<boolean>;

    /**
     * Stops the shared speaker immediately, discarding any queued speech.
     * The Promises of the interrupted utterances resolve to `false`.
     */
    function stop(): void;

    /**
     * Creates a speaker, with its own queue of speech and its own voice, rate, pitch and volume.
     * Each speaker speaks independently, so several can talk at once.
     * @returns A new `HSSpeaker`.
     */
    function create(): HSSpeaker;

    /**
     * The text-to-speech voices installed on this Mac, sorted by language and name.
     * The user's Personal Voices are only included once `hs.permissions.requestPersonalVoice()` has been granted.
     * @param language A BCP-47 language code, or a language prefix such as `"en"`, to list only the voices for that language.
     * @returns The installed voices.
     */
    function voices(language?: string | null): HSSpeechVoice[];

    /**
     * The system's default voice for a language.
     * @param language A BCP-47 language code, e.g. `"de-DE"`. Defaults to the user's current language.
     * @returns The default voice, or `null` if no voice is installed for that language.
     */
    function defaultVoice(language?: string | null): HSSpeechVoice | null;

    /**
     * Asks VoiceOver to speak an announcement, using the user's VoiceOver voice and settings.
     * Does nothing if VoiceOver isn't running.
     *
     * Announcements are sent with VoiceOver's AppleScript support, which works while another app
     * is in front. Two things must be allowed first:
     * - **"Allow VoiceOver to be controlled with AppleScript"** must be turned on in VoiceOver Utility's
     *   General settings.
     * - Hammerspoon 2 must be allowed to control VoiceOver. macOS asks the first time an announcement
     *   is made; afterwards it's in **System Settings → Privacy & Security → Automation**.
     *
     * If either is missing, the Promise resolves to `false` and a warning is logged to the Console.
     * Announcements are passed to VoiceOver one at a time, in the order they were made.
     * @param text The text to announce.
     * @returns Resolves to `true` once VoiceOver has accepted the announcement, or `false` if VoiceOver isn't running or refused it
     */
    function announce(text: string): Promise<boolean>;

    /**
     * Whether the shared speaker is speaking, paused or has speech queued.
     */
    const isSpeaking: boolean;

    /**
     * Whether VoiceOver is running.
     */
    const isVoiceOverRunning: boolean;

}

/**
 * A text-to-speech speaker, with its own queue of speech. Create one with `hs.speech.create()`.
 *
 * Text passed to `speak()` is queued, and spoken after anything already queued. The `voice`,
 * `rate`, `pitch`, `volume` and `prefersAssistiveTechnologySettings` properties apply to speech queued after they are set, and can be
 * overridden for a single utterance with `speak()`'s options.
 */
declare class HSSpeaker {
    /**
     * Queues text to be spoken. Speech queued by earlier calls is spoken first.
     * @remarks A speaker with speech queued keeps speaking even if you don't keep a reference to it
     * @param text The text to speak.
     * @param options How to speak this text, overriding the speaker's properties.
     * @returns Resolves to `true` when the text has been spoken, or `false` if it was interrupted by `stop()`. Rejects if an option is invalid, such as an unknown voice
     */
    speak(text: string, options?: HSSpeechOptions): Promise<boolean>;

    /**
     * Stops speaking immediately, discarding any queued speech.
     * The Promises of the interrupted utterances resolve to `false`.
     * @returns This speaker, for chaining.
     */
    stop(): HSSpeaker;

    /**
     * Pauses speech, which can be continued with `resume()`. Queued speech stays queued.
     * @param atWordBoundary If `true`, finishes the current word before pausing. Defaults to `false`, which pauses immediately.
     * @returns This speaker, for chaining.
     */
    pause(atWordBoundary?: boolean): HSSpeaker;

    /**
     * Continues speech paused by `pause()`.
     * @returns This speaker, for chaining.
     */
    resume(): HSSpeaker;

    /**
     * A unique identifier for this speaker.
     */
    readonly identifier: string;

    /**
     * The identifier of the voice this speaker uses, or `null` for the system's default voice.
     * Assign a voice's identifier or name (see `hs.speech.voices()`) to change it, or `null` to go back to the default. An unknown voice is ignored, and logged.
     */
    voice: string | null;

    /**
     * The speaking rate, from `0.0` (slowest) to `1.0` (fastest). Defaults to `0.5`, the normal rate.
     */
    rate: number;

    /**
     * The pitch multiplier, from `0.5` to `2.0`. Defaults to `1.0`.
     */
    pitch: number;

    /**
     * The volume, from `0.0` (silent) to `1.0` (full volume). Defaults to `1.0`.
     */
    volume: number;

    /**
     * Whether to speak with the settings of a running assistive technology, such as VoiceOver's voice and rate, instead of this speaker's `voice`, `rate`, `pitch` and `volume`. Defaults to `false`.
     * Has no effect when no assistive technology is running.
     */
    prefersAssistiveTechnologySettings: boolean;

    /**
     * Whether this speaker is speaking, paused or has speech queued.
     */
    readonly isSpeaking: boolean;

    /**
     * Whether this speaker has been paused with `pause()`.
     */
    readonly isPaused: boolean;

}

/**
 * How an utterance is spoken. Every field is optional; a speaker's own properties are used for any that are missing
 */
interface HSSpeechOptions {
    /** The identifier or name of a voice, e.g. `"com.apple.voice.compact.en-US.Samantha"` or `"Samantha"`. See `hs.speech.voices()` */
    voice?: string;
    /** A BCP-47 language code, e.g. `"fr-FR"`. Speaks with the system's default voice for that language. Ignored if `voice` is given */
    language?: string;
    /** The speaking rate, from `0.0` (slowest) to `1.0` (fastest). `0.5` is the normal rate */
    rate?: number;
    /** The pitch multiplier, from `0.5` to `2.0`. `1.0` is the normal pitch */
    pitch?: number;
    /** The volume, from `0.0` (silent) to `1.0` (full volume) */
    volume?: number;
    /** Seconds to wait before speaking this utterance */
    preDelay?: number;
    /** Seconds to wait after speaking this utterance, before the next one */
    postDelay?: number;
    /** Whether to speak with the settings of a running assistive technology, such as VoiceOver's voice and rate, instead of the other options. Has no effect when no assistive technology is running */
    prefersAssistiveTechnologySettings?: boolean;
}

/**
 * A text-to-speech voice installed on this Mac
 */
interface HSSpeechVoice {
    /** The voice's unique identifier, which can be passed as the `voice` option */
    identifier: string;
    /** The voice's display name, e.g. `"Samantha"` */
    name: string;
    /** The voice's BCP-47 language code, e.g. `"en-US"` */
    language: string;
    /** The voice's quality. Enhanced and premium voices are larger downloads */
    quality: "default" | "enhanced" | "premium";
    /** The voice's gender */
    gender: "male" | "female" | "unspecified";
    /** Whether this is a Personal Voice the user created. See `hs.permissions.requestPersonalVoice()` */
    isPersonalVoice: boolean;
    /** Whether this is a novelty voice, such as `"Bells"` or `"Zarvox"` */
    isNoveltyVoice: boolean;
}

/**
 * What every loaded Spoon has: the details `hs.spoons.load()` sets on it from its `spoon.json`.
 */
interface HSSpoon {
    /** The Spoon's name */
    readonly name: string;
    /** Who wrote the Spoon */
    readonly author: string;
    /** The Spoon's version */
    readonly version: string;
    /** What the Spoon does */
    readonly description: string;
}

/**
 * A hotkey for one of a Spoon's actions, as `[mods, key, message]` or `{ mods, key, message }`.
 * `message` is optional: a string is shown when the hotkey is pressed, and `true` shows the
 * action's own message.
 */
type HSSpoonHotkey = [mods: string[], key: string | number, message?: string | boolean] | { mods: string[]; key: string | number; message?: string | boolean };

/**
 * The methods `hs.spoons.load()` gives a Spoon that exports `bindings`, whose actions are `Action`.
 */
interface HSSpoonHotkeyMethods<Action extends string> {
    /**
     * Binds hotkeys to the Spoon's actions. A hotkey of `null` or `false` unbinds the action's hotkey.
     * @param mapping The hotkey for each action, keyed by the action's name
     * @returns The Spoon, so calls can be chained
     */
    bindHotkeys(mapping: { [A in Action]?: HSSpoonHotkey | null | false }): this;

    /**
     * Unbinds the hotkeys of some or all of the Spoon's actions.
     * @param actions The actions whose hotkeys to unbind, or all of them if it's left out
     * @returns The Spoon, so calls can be chained
     */
    unbindHotkeys(actions?: Action[]): this;
}

/**
 * The Spoon whose init.js exports `Exports`, once `hs.spoons.load()` has loaded it. A Spoon's
 * init.d.ts registers itself as `HSSpoons[name]: HSSpoonOf<typeof its exports>`.
 */
type HSSpoonOf<Exports> = HSSpoon & (Exports extends { bindings: infer Bindings }
    ? Omit<Exports, keyof HSSpoon | "bindHotkeys" | "unbindHotkeys"> & HSSpoonHotkeyMethods<Extract<keyof Bindings, string>>
    : Omit<Exports, keyof HSSpoon>);

/**
 * The Spoons that ship type declarations, keyed by name. Each Spoon's init.d.ts adds itself, with
 * `declare global { interface HSSpoons { Name: HSSpoonOf<...> } }`, so including `Spoons/*\/init.d.ts`
 * in your tsconfig.json types `hs.spoons.load("Name")`, `hs.spoons.use("Name", ...)` and
 * `hs.spoons.Name`.
 */
interface HSSpoons {}

/**
 * A Spoon that doesn't ship type declarations: its details, and anything else.
 */
type HSUntypedSpoon = HSSpoon & { [property: string]: any };

/**
 * The Spoon named `Name`: its declared type if it ships one, or else `HSUntypedSpoon`.
 */
type HSSpoonNamed<Name extends string> = Name extends keyof HSSpoons ? HSSpoons[Name] : HSUntypedSpoon;

/**
 * The settings `hs.spoons.use()`'s `config` can set on the Spoon named `Name`: the properties it
 * exports that aren't methods.
 */
type HSSpoonConfig<Name extends string> = Name extends keyof HSSpoons
    ? { [K in keyof HSSpoons[Name] as K extends keyof HSSpoon ? never : HSSpoons[Name][K] extends (...args: any[]) => any ? never : K]?: HSSpoons[Name][K] }
    : Record<string, any>;

/**
 * The hotkeys `hs.spoons.use()`'s `hotkeys` can bind for the Spoon named `Name`: what its
 * `bindHotkeys()` takes.
 */
type HSSpoonHotkeys<Name extends string> = Name extends keyof HSSpoons
    ? (HSSpoons[Name] extends { bindHotkeys(mapping: infer Mapping): any } ? Mapping : Record<string, any>)
    : Record<string, any>;

/**
 * Load, install and update Spoons - packaged, reusable pieces of configuration.
 *
 * Spoons live in the `Spoons` directory inside your config directory. Every Spoon you load is
 * also available on `hs.spoons` under its name, so `hs.spoons.load("Greeter")` makes
 * `hs.spoons.Greeter` available to the rest of your config. That's why a Spoon can't be named
 * after one of this module's own methods or properties.
 *
 * Spoons can be installed from any GitHub repository (`"owner/repo"`), or from a zip file at any
 * `https://` URL. There's no central list of Spoons: you choose where each one comes from, so
 * only install Spoons from sources you trust. Pin the version you install with `ref` (a GitHub
 * tag or commit) or `sha256` (for a zip URL), and nothing changes until you choose to.
 *
 * ## Quick start
 *
 * ```js
 * // Installs Greeter the first time this runs, then loads it, configures it and starts it
 * hs.spoons.use("Greeter", {
 *     source: "jane/hs2-spoons",
 *     ref: "v1.2.0",
 *     config: { message: "Time for a break!" },
 *     start: true
 * })
 * ```
 */
declare namespace hs.spoons {
    /**
     * Load an installed Spoon by name, or a Spoon from any directory with the `path` option. A
     * Spoon must contain a well-formed `spoon.json` (with
     * non-empty `name`, `author`, `version`, and `description` fields) and an `init.js`, or
     * loading fails with an exception. `init.js` is loaded through the same `require()` used for
     * the rest of your config, so it can itself `require()` further files from within the
     * Spoon's own directory using relative paths. On success, the Spoon is also stored on
     * `hs.spoons` under its name, so other code can reach it without loading it again.
     *
     * `init.js` must set `module.exports` to an object (not a function) - loading fails with an
     * exception otherwise. Its `name`, `author`,
     * `description`, and `version` properties are then set from `spoon.json`, overwriting any
     * of the same name the Spoon's own `init.js` set, so that information is always present and
     * always reflects what's on disk (a warning is logged if `spoon.json`'s `name` doesn't
     * match the Spoon's directory name). If the resulting object has an `init()` method, it's called
     * automatically (with `this` bound to the object) before `load()` returns - matching
     * Hammerspoon 1's behavior. An exception thrown from `init()` fails the load: nothing is
     * stored on `hs.spoons`, and `load()` throws. Unlike `init.js` itself (which `require()`
     * only ever evaluates once), `init()` runs again on every `load()` call for the same Spoon,
     * since the same cached object is returned each time - write it to be safe to call more
     * than once, or do one-time setup at `init.js`'s top level instead.
     *
     * If the object has a `bindings` object (its actions, keyed by name), it's given a generic
     * `bindHotkeys(mapping)` before `init()` runs, which binds the hotkeys in `mapping` (e.g.
     * `{ show: [["cmd", "alt"], "g"] }`) to those actions, and an `unbindHotkeys(actions)` that
     * unbinds them again. These replace any `bindHotkeys()` and `unbindHotkeys()` the Spoon
     * exports itself. A Spoon without `bindings` keeps its own, if it has them. See the Spoons
     * guide for the details.
     *
     * If the object has a `shutdown()` method, it's called (with `this` bound to the object) just
     * before your config is torn down, with `"reload"` or `"quit"`, as `hs.onShutdown` is. Loaded
     * Spoons are shut down newest first, after `hs.onShutdown`.
     *
     * `path` is for developing a Spoon: it loads the Spoon straight from that directory (such as
     * a `.spoon2` bundle in your own checkout of its repository), instead of from `Spoons/`, so
     * reloading your config picks up your changes. Nothing is installed or copied, and a Spoon
     * of the same name that's installed is ignored. A warning is logged each time, so a config
     * that still points at a development copy doesn't go unnoticed.
     *
     * A Spoon whose `spoon.json` has a `minimumHSVersion` isn't loaded by an older Hammerspoon 2
     * (see `hs.appinfo.version`): `init.js` isn't run, and `load()` throws, naming both versions.
     *
     * The exception's `code` is `ENOTINSTALLED` if there's no such Spoon, `ENOTFOUND` if `path`
     * isn't a directory, `EINVALIDARG` if the name can't be a Spoon's or an option is malformed,
     * `EINVALIDSPOON` if the Spoon is malformed, or `EVERSION` if it needs a newer Hammerspoon 2.
     * An exception thrown by the Spoon's own code is
     * passed on as it is.
     * @param name The Spoon's name, matching its directory name under `Spoons/`. It's also the name it's stored under on `hs.spoons`.
     * @param options Where to load the Spoon from
     * @returns Whatever the Spoon's `init.js` assigned to `module.exports`
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function load<Name extends string>(name: Name, options?: {
        /** A directory to load the Spoon from instead of `Spoons/`. A relative path is relative to your config directory, and `~` is your home directory. */
        path?: string;
    } | null): HSSpoonNamed<Name>;

    /**
     * Download a Spoon and install it into the `Spoons` directory. It isn't loaded: call
     * `hs.spoons.load()` (or use `hs.spoons.use()`, which does both) once it's installed.
     *
     * The source is downloaded as a zip file. Its Spoons are every `*.spoon2` directory at its top
     * level or in a `Spoons` directory, or, if there are none, the whole archive, if it's a single
     * Spoon. An archive that holds a single directory, as a repository's does, is looked inside.
     *
     * The Promise rejects with an `Error` whose `code` says what went wrong: `EINVALIDARG`,
     * `ENOTFOUND` (no such repository, ref, URL, or Spoon in the archive), `ENETWORK`,
     * `EINTEGRITY` (the download didn't match `sha256`), `EINVALIDSPOON`, `EEXISTS`, or `EIO` (for
     * anything else, such as failing to write the Spoon to disk).
     * @param name The name of the Spoon to install
     * @param options Where to install the Spoon from
     * @returns Resolves with the installed Spoon's details
     */
    function install(name: string, options: {
        /** A GitHub repository (`"owner/repo"` or its `https://github.com/...` URL) or the `https://` URL of a zip file */
        source: string;
        /** A branch, tag or commit to install from (GitHub only; the default branch if omitted) */
        ref?: string;
        /** The expected SHA-256 of the download */
        sha256?: string;
        /** `true` replaces a Spoon that's already installed, rather than failing */
        force?: boolean;
    } | null): Promise<{name: string, version: string, author: string, description: string, source: string, ref: string | null, commit: string | null}>;

    /**
     * List the Spoons that can be installed from a source, without installing anything.
     * @param source A GitHub repository (`"owner/repo"` or its `https://github.com/...` URL) or the `https://` URL of a zip file
     * @param options Where to look, as for `install()`
     * @returns Resolves with the Spoons found
     */
    function available(source: string, options?: {
        /** A branch, tag or commit to look in (GitHub only; the default branch if omitted) */
        ref?: string;
        /** The expected SHA-256 of the download */
        sha256?: string;
    } | null): Promise<{name: string, version: string, author: string, description: string}[]>;

    /**
     * Update an installed Spoon: download it again from where it was installed from (the same
     * source, ref and URL), and reinstall it if its version has changed. A Spoon installed from
     * a pinned tag, commit or versioned URL doesn't change; install the newer one with
     * `install(name, { ..., force: true })` instead.
     *
     * Only the files on disk change. If the Spoon is already loaded, it keeps running its old
     * version until your config is reloaded, which calls the old version's `shutdown()` (if it
     * has one) and then loads the new one.
     *
     * Besides the codes `install()` uses, the Promise rejects with `ENOTINSTALLED`, `ENOSOURCE`
     * for a Spoon that wasn't installed by `install()` (or was since replaced some other way, such
     * as by opening a `.spoon2` file), or `ECANCELED` if the Spoon was reinstalled while the
     * update was downloading.
     * @param name The name of the installed Spoon
     * @returns Resolves with true if the Spoon was updated, or false if it was already up to date
     */
    function update(name: string): Promise<boolean>;

    /**
     * Update every installed Spoon, as `update()` does, logging each one to the Console as it's
     * done, and then a summary. Spoons installed from the same source share one download, and
     * different sources are downloaded one at a time. Spoons installed some other way than by
     * `install()` (such as by opening a `.spoon2` file) are skipped, since there's nowhere to
     * update them from. A Spoon that fails to update doesn't stop the others. `isUpdating` is
     * true until they've all finished.
     *
     * Typing `hs.spoons.updateAll()` into the Console is enough: the updates start straight away,
     * and their progress is logged there. The returned Promise is for code that wants the
     * results. It never rejects: a Spoon that couldn't be updated has a status of `"failed"`, and
     * an `error` with the code and message `update()` would have rejected with.
     * @returns Resolves with what happened to each installed Spoon, sorted by name
     */
    function updateAll(): Promise<{name: string, status: "updated" | "upToDate" | "skipped" | "failed", error: {code: string, message: string} | null}[]>;

    /**
     * Remove an installed Spoon. If it's already loaded, it keeps running until your config is
     * reloaded, so stop it first if it has a `stop()` method.
     * @param name The name of the installed Spoon
     * @returns true if the Spoon was removed, or false if it wasn't installed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function uninstall(name: string): boolean;

    /**
     * List the installed Spoons. Those installed by `install()` also say where they came from.
     * @returns The installed Spoons, sorted by name
     */
    function installed(): {name: string, version: string, author: string, description: string, source?: string, ref?: string | null, commit?: string | null}[];

    /**
     * Load and configure a Spoon in one step, installing it first if it isn't installed yet - the
     * built-in equivalent of Hammerspoon 1's SpoonInstall:andUse().
     *
     * If the Spoon is already installed, it's loaded and configured before `use()` returns, so
     * `hs.spoons.<name>` can be used on the very next line, and nothing is downloaded. If it isn't
     * installed and `source` is given, it's installed in the background (see `hs.spoons.install()`),
     * then loaded and configured, and a notification says so; put anything that needs the Spoon in
     * `fn`, or after the returned Promise resolves. An installed Spoon is never updated by `use()`:
     * call `hs.spoons.update()` for that.
     *
     * `path` loads the Spoon from a directory of your own instead, as `hs.spoons.load()` does, for
     * developing a Spoon: nothing is installed, and an installed copy is ignored. It takes precedence
     * over `source`, `ref` and `sha256`, which are ignored while it's given, so a config can keep its
     * `source` for everyone else and add `path` while you work on the Spoon.
     *
     * Configuration is applied after the Spoon is loaded (and its `init()` has run), in this order:
     * each property of `config` is set on the Spoon's object, exactly as if you'd assigned it
     * yourself, `hotkeys` is passed to its `bindHotkeys()` method, `fn` is called with the Spoon,
     * and finally `start()` is called if `start` is true.
     *
     * The Promise rejects with an `Error` with a `code`, as `hs.spoons.install()`'s does, plus
     * `ENOTINSTALLED` if the Spoon isn't installed and no `source` was given, or the error thrown by
     * loading or configuring the Spoon.
     * @param name The name of the Spoon
     * @param options How to install, load and configure the Spoon
     * @returns Resolves with the Spoon once it's loaded and configured, or null if `disable` is true
     */
    function use<Name extends string>(name: Name, options?: {
        /** Where to install the Spoon from if it isn't installed, as for `hs.spoons.install()` */
        source?: string;
        /** The branch, tag or commit to install from, as for `hs.spoons.install()` */
        ref?: string;
        /** The expected SHA-256 of the download, as for `hs.spoons.install()` */
        sha256?: string;
        /** A directory to load the Spoon from instead (relative to your config directory), as for `hs.spoons.load()`. Takes precedence over `source`, `ref` and `sha256` */
        path?: string;
        /** Properties to set on the Spoon's object; which ones it reads is up to the Spoon */
        config?: HSSpoonConfig<Name>;
        /** Passed to the Spoon's `bindHotkeys()`, or `"default"` passes its `defaultHotkeys` */
        hotkeys?: HSSpoonHotkeys<Name> | "default";
        /** Called with the Spoon after it's configured */
        fn?: (spoon: HSSpoonNamed<Name>) => void;
        /** `true` calls the Spoon's `start()` last */
        start?: boolean;
        /** `true` does nothing at all, which is easier than commenting the call out */
        disable?: boolean;
    }): Promise<HSSpoonNamed<Name> | null>;

    /**
     * Whether `update()` or `updateAll()` is running. It stays true for the whole of an
     * `updateAll()`.
     */
    const isUpdating: boolean;

}

/**
 * Query the macOS Spotlight metadata database.
 *
 * `hs.spotlight` wraps `NSMetadataQuery` to let you search for files and other
 * metadata objects indexed by Spotlight. Queries use `NSPredicate` syntax with
 * `kMDItem*` attribute keys (see `hs.spotlight.attribute` for common shortcuts).
 *
 * ## Quick start
 *
 * ```js
 * // Find all PDFs in the home directory and log their paths
 * const q = hs.spotlight.create()
 * q.setQuery("kMDItemContentType == 'com.adobe.pdf'")
 *  .setScopes([hs.spotlight.scope.home])
 *  .setCallback((event) => {
 *      if (event === 'didFinish') {
 *          console.log('Found ' + q.count + ' PDFs')
 *          q.results().forEach(item =>
 *              console.log(item.valueForAttribute(hs.spotlight.attribute.path))
 *          )
 *          q.stop()
 *      }
 *  })
 *  .start()
 * ```
 *
 * ## One-shot search convenience
 *
 * ```js
 * const q = hs.spotlight.search(
 *     "kMDItemDisplayName BEGINSWITH 'Invoice'",
 *     (event) => {
 *         if (event === 'didFinish') {
 *             console.log('Found ' + q.count + ' invoices')
 *             q.stop()
 *         }
 *     }
 * )
 * ```
 *
 * ## Grouping results by attribute
 *
 * ```js
 * const q = hs.spotlight.create()
 * q.setQuery("kMDItemContentTypeTree == 'public.image'")
 *  .setScopes([hs.spotlight.scope.home])
 *  .setGroupingAttributes([hs.spotlight.attribute.kind])
 *  .setCallback((event) => {
 *      if (event === 'didFinish') {
 *          q.groups().forEach(g =>
 *              console.log(g.value() + ': ' + g.count + ' images')
 *          )
 *          q.stop()
 *      }
 *  })
 *  .start()
 * ```
 *
 * ## Monitoring for live changes
 *
 * ```js
 * // Keep the query running to receive live-update events
 * const q = hs.spotlight.create()
 * q.setQuery("kMDItemContentType == 'com.apple.application-bundle'")
 *  .setScopes(['/Applications'])
 *  .setCallback((event, update) => {
 *      if (event === 'didFinish') {
 *          console.log('Initial scan: ' + q.count + ' apps')
 *      } else if (event === 'didUpdate') {
 *          console.log('App list changed — now ' + q.count + ' apps')
 *          if (update) console.log('Added: ' + update.added.length)
 *      }
 *  })
 *  .start()
 * // Call q.stop() when you no longer want live updates
 * ```
 */
declare namespace hs.spotlight {
    /**
     * Creates and returns a new, unconfigured Spotlight query.
     *
     * Configure it with `setQuery()`, `setScopes()`, and `setCallback()`, then call `start()`.
     * The query is automatically stopped and released when the module shuts down.
     * @returns A new `HSSpotlightQuery`
     */
    function create(): HSSpotlightQuery;

    /**
     * Convenience helper that creates, configures, and starts a query in one call.
     *
     * Equivalent to `create().setQuery(predicate).setCallback(callback).start()`.
     * Call `q.stop()` from inside `callback` (when `event === 'didFinish'`) to end
     * the search once you have what you need.
     * @param predicate An NSPredicate-format query string
     * @param callback A function called with lifecycle event name and optional update data
     * @returns The `HSSpotlightQuery` object (use to stop the search early)
     */
    function search(predicate: string, callback: (event: "didStart" | "inProgress" | "didFinish" | "didUpdate", update?: {added: HSSpotlightItem[], changed: HSSpotlightItem[], removed: HSSpotlightItem[]}) => void): HSSpotlightQuery;

    /**
     * Predefined search scope constants for use with `HSSpotlightQuery.setScopes()`.
     *
     * | Key | Description |
     * |-----|-------------|
     * | `home` | The current user's home directory |
     * | `computer` | All locally mounted volumes |
     * | `network` | Network-mounted volumes |
     * | `applications` | Common locations for .app bundles |
     * | `icloud` | iCloud Documents |
     * | `icloudData` | iCloud Data (non-document ubiquitous files) |
     */
    const scope: Record<string, string[]>;

    /**
     * Common Spotlight metadata attribute key shortcuts.
     *
     * These are plain `kMDItem*` string values — using them is equivalent to typing
     * the raw key name, but they provide autocomplete and avoid typos.
     *
     * | Key | Attribute | Description |
     * |-----|-----------|-------------|
     * | `path` | `kMDItemPath` | Absolute filesystem path |
     * | `displayName` | `kMDItemDisplayName` | User-visible display name |
     * | `fsName` | `kMDItemFSName` | Filename on disk |
     * | `contentType` | `kMDItemContentType` | UTI content type |
     * | `contentTypeTree` | `kMDItemContentTypeTree` | Full UTI conformance tree |
     * | `kind` | `kMDItemKind` | Finder "Kind" string |
     * | `fileSize` | `kMDItemFSSize` | File size in bytes |
     * | `creationDate` | `kMDItemFSCreationDate` | Filesystem creation date |
     * | `modifiedDate` | `kMDItemFSContentChangeDate` | Last content modification date |
     * | `lastUsedDate` | `kMDItemLastUsedDate` | Last time the item was opened |
     * | `useCount` | `kMDItemUseCount` | Number of times opened |
     * | `authors` | `kMDItemAuthors` | Document authors |
     * | `title` | `kMDItemTitle` | Document title |
     * | `comment` | `kMDItemComment` | User comment |
     * | `keywords` | `kMDItemKeywords` | Tags/keywords |
     * | `durationSeconds` | `kMDItemDurationSeconds` | Media duration in seconds |
     * | `pixelWidth` | `kMDItemPixelWidth` | Image/video width in pixels |
     * | `pixelHeight` | `kMDItemPixelHeight` | Image/video height in pixels |
     * | `whereFroms` | `kMDItemWhereFroms` | Download source URLs |
     * | `bundleIdentifier` | `kMDItemCFBundleIdentifier` | App bundle identifier |
     */
    const attribute: Record<string, string>;

}

/**
 * A grouped set of Spotlight results that share a common metadata attribute value.
 *
 * Groups are returned by `HSSpotlightQuery.groups()` when grouping attributes have been
 * configured with `setGroupingAttributes()`. Do not instantiate `HSSpotlightGroup` directly.
 *
 * When multiple grouping attributes are specified, groups nest: each group has `subgroups()`
 * containing the next level of grouping.
 */
declare class HSSpotlightGroup {
    /**
     * The shared value of the grouping attribute for all results in this group.
     *
     * Returns `null` only in the unlikely case that the underlying value cannot be bridged.
     * @returns The attribute value (string, number, Date, etc.) or null
     */
    value(): any | null;

    /**
     * Returns the items contained in this group as an array of `HSSpotlightItem` objects.
     * @returns An array of `HSSpotlightItem` objects
     */
    results(): HSSpotlightItem[];

    /**
     * Returns nested subgroups when multiple grouping attributes were specified.
     *
     * Returns an empty array if no subgroups exist for this group.
     * @returns An array of `HSSpotlightGroup` objects
     */
    subgroups(): HSSpotlightGroup[];

    /**
     * A unique identifier for this group object (UUID string).
     */
    readonly identifier: string;

    /**
     * The metadata attribute name by which results in this group are clustered.
     */
    readonly attribute: string;

    /**
     * The number of results contained in this group.
     */
    readonly count: number;

}

/**
 * An individual result returned by a Spotlight query.
 *
 * Instances are returned by `HSSpotlightQuery.results()` and related methods.
 * Do not instantiate `HSSpotlightItem` directly.
 *
 * Metadata values are read via `valueForAttribute()` using standard `kMDItem*` keys.
 * Call `attributes()` to discover which keys are populated on a particular item.
 * Common attribute key shortcuts live in `hs.spotlight.attribute`.
 */
declare class HSSpotlightItem {
    /**
     * Returns the list of metadata attribute names present on this item.
     *
     * The list is typically not exhaustive — some attributes (such as `kMDItemPath`)
     * may be readable via `valueForAttribute()` even when absent from this list.
     * @returns An array of attribute name strings
     */
    attributes(): string[];

    /**
     * Returns the value for a specific metadata attribute, or `null` if absent.
     *
     * The return type depends on the attribute: common types include strings, numbers,
     * dates, and arrays of strings. `NSURL`-typed values are automatically converted
     * to their string representation.
     * @param key An attribute key such as `"kMDItemPath"` or `hs.spotlight.attribute.path`
     * @returns The attribute value, or null
     */
    valueForAttribute(key: string): any | null;

    /**
     * A unique identifier for this result object (UUID string).
     */
    readonly identifier: string;

}

/**
 * A configurable Spotlight search query that can be started, stopped, and queried for results.
 *
 * Create instances via `hs.spotlight.create()` or the convenience helper `hs.spotlight.search()`.
 * Configure the query with chainable setter methods, register a callback, then call `start()`.
 *
 * Results accumulate during the initial gathering phase (`"didStart"` → `"inProgress"` → `"didFinish"`)
 * and continue to update during the live-monitoring phase (`"didUpdate"`). Stop explicitly
 * with `stop()` when you no longer need live updates.
 */
declare class HSSpotlightQuery {
    /**
     * Sets the NSPredicate query string for this search.
     *
     * The string must be a valid `NSPredicate` format expression using `kMDItem*` attribute
     * keys and MDQuery operators (`==`, `!=`, `<`, `>`, `BEGINSWITH`, `CONTAINS`, etc.).
     *
     * If the query is already running when this is called, it is stopped and restarted
     * automatically.
     * @param predicate An NSPredicate-format query string
     * @returns this query, for chaining
     */
    setQuery(predicate: string): HSSpotlightQuery;

    /**
     * Sets the search scopes that restrict where Spotlight looks.
     *
     * Pass an array of predefined scope strings from `hs.spotlight.scope`, absolute
     * directory paths, or a mix of both. Paths beginning with `~` are expanded to the
     * user's home directory.
     *
     * When not set, the query defaults to `hs.spotlight.scope.computer`.
     * @param scopes An array of scope-constant strings or absolute directory paths
     * @returns this query, for chaining
     */
    setScopes(scopes: string[]): HSSpotlightQuery;

    /**
     * Sets sort descriptors that control the order of results.
     * @param descriptors The sort descriptors, in order of precedence: each a `kMDItem*` key to sort on, and whether to sort in ascending order (the default)
     * @returns this query, for chaining
     */
    setSortDescriptors(descriptors: {attribute: string, ascending?: boolean}[]): HSSpotlightQuery;

    /**
     * Sets the attributes by which results will be grouped.
     *
     * When grouping attributes are set, use `groups()` to retrieve results organised into
     * `HSSpotlightGroup` objects. Specifying multiple attributes creates nested subgroups
     * accessible via `group.subgroups()`.
     * @param attrs An array of attribute name strings
     * @returns this query, for chaining
     */
    setGroupingAttributes(attrs: string[]): HSSpotlightQuery;

    /**
     * Sets the attributes for which aggregate value-list summaries are computed.
     *
     * After the query finishes, `valueLists()` returns aggregate data for each specified
     * attribute: distinct values and the number of results carrying each value.
     * @param attrs An array of attribute name strings
     * @returns this query, for chaining
     */
    setValueListAttributes(attrs: string[]): HSSpotlightQuery;

    /**
     * Registers a callback that receives query lifecycle events.
     *
     * The callback is called with:
     * - `event` (string): one of `"didStart"`, `"inProgress"`, `"didFinish"`, `"didUpdate"`
     * - `update` (object, `"didUpdate"` only): `{ added, changed, removed }` — each an array
     *   of `HSSpotlightItem` objects describing what changed in this update cycle
     * @param fn Called with lifecycle event name and optional update data containing added/changed/removed item arrays
     * @returns this query, for chaining
     */
    setCallback(fn: (event: "didStart" | "inProgress" | "didFinish" | "didUpdate", update?: {added: HSSpotlightItem[], changed: HSSpotlightItem[], removed: HSSpotlightItem[]}) => void): HSSpotlightQuery;

    /**
     * Starts the query.
     *
     * The query must have a predicate set (via `setQuery()`) before calling `start()`.
     * Calling `start()` on an already-running query is a no-op.
     * @remarks A started query, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns this query, for chaining
     */
    start(): HSSpotlightQuery;

    /**
     * Stops the query while preserving accumulated results.
     *
     * After stopping, `results()`, `count`, `groups()`, and `valueLists()` continue to
     * return the last gathered data. Call `start()` again to resume.
     * @returns this query, for chaining
     */
    stop(): HSSpotlightQuery;

    /**
     * Returns the current results as an array of `HSSpotlightItem` objects.
     *
     * The result set is briefly frozen during access to ensure consistency. Safe to call
     * from within a query callback.
     * @returns An array of `HSSpotlightItem` objects (may be empty if the query has not run)
     */
    results(): HSSpotlightItem[];

    /**
     * Returns grouped results when grouping attributes have been configured.
     *
     * Returns an empty array if `setGroupingAttributes()` was not called.
     * @returns An array of `HSSpotlightGroup` objects
     */
    groups(): HSSpotlightGroup[];

    /**
     * Returns aggregate value-list summaries for attributes set via `setValueListAttributes()`.
     *
     * Returns an empty array if `setValueListAttributes()` was not called.
     * @returns The summaries
     */
    valueLists(): {
        /** The attribute name */
        attribute: string;
        /** Each distinct value of the attribute, and how many results have it */
        values: {value: any, count: number}[];
    }[];

    /**
     * A unique identifier for this query object (UUID string).
     */
    readonly identifier: string;

    /**
     * The number of results gathered so far.
     */
    readonly count: number;

    /**
     * Whether the query is currently running (gathering or monitoring for live updates).
     */
    readonly isRunning: boolean;

    /**
     * Whether the query is in the initial gathering phase.
     *
     * `true` from `"didStart"` until `"didFinish"`; `false` thereafter while live-monitoring.
     */
    readonly isGathering: boolean;

}

/**
 * Direct hardware control of Elgato Stream Deck devices — buttons, encoders, and the
 * LCD touch strip on the Stream Deck Plus.
 *
 * ## Enumerating devices
 *
 * ```javascript
 * const decks = hs.streamdeck.all()
 * decks.forEach(d => console.log(d.deckType + " — " + d.serialNumber))
 * ```
 *
 * ## Watching for connect / disconnect events
 *
 * ```javascript
 * hs.streamdeck.on("connected", device => console.log("Connected: " + device.deckType))
 * hs.streamdeck.on("disconnected", device => console.log("Disconnected: " + device.deckType))
 * ```
 *
 * ## Driving a device
 *
 * ```javascript
 * const deck = hs.streamdeck.all()[0]
 * deck.setBrightness(50)
 * deck.setButtonColor(1, HSColor.named("red"))
 * deck.onButton((device, button, isDown) => {
 *     console.log("button " + button + (isDown ? " down" : " up"))
 * })
 * ```
 */
declare namespace hs.streamdeck {
    /**
     * All Stream Deck devices currently connected to the system.
     * @returns An array of `HSStreamDeckDevice` objects
     */
    function all(): HSStreamDeckDevice[];

    /**
     * Find the connected device with the given serial number.
     * @param serialNumber The serial number to search for
     * @returns An `HSStreamDeckDevice` if found, `null` otherwise
     */
    function findBySerialNumber(serialNumber: string): HSStreamDeckDevice | null;

    /**
     * Register a listener for Stream Deck connect/disconnect events.
     * @param event The event to listen for
     * @param listener Called with the affected device when a matching event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSStreamDeckEvent, listener: (device: HSStreamDeckDevice) => void): void;

    /**
     * Remove a previously registered Stream Deck connect/disconnect listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSStreamDeckEvent, listener: (device: HSStreamDeckDevice) => void): void;

    /**
     * Register a listener that fires at most once for a Stream Deck connect/disconnect event.
     * @param event The event to listen for
     * @param listener Called the next time a matching event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSStreamDeckEvent, listener: (device: HSStreamDeckDevice) => void): void;

}

/**
 * A Stream Deck device, obtained via `hs.streamdeck.all()` or a discovery watcher — do
 * not instantiate directly.
 */
declare class HSStreamDeckDevice {
    /**
     * Sets the device's brightness.
     * @param brightness A whole number 0-100, the percentage brightness level
     * @returns self, for chaining
     */
    setBrightness(brightness: number): HSStreamDeckDevice;

    /**
     * Resets the device to its power-on state (clears all button images).
     * @returns self, for chaining
     */
    reset(): HSStreamDeckDevice;

    /**
     * Sets a button's image.
     * @param button The button number, from `1` to `keyCount`
     * @param image An `HSImage` to display on the button. It is resized to fit.
     * @returns self, for chaining
     */
    setButtonImage(button: number, image: HSImage): HSStreamDeckDevice;

    /**
     * Sets a button to a solid color.
     * @param button The button number, from `1` to `keyCount`
     * @param color An `HSColor`
     * @returns self, for chaining
     */
    setButtonColor(button: number, color: HSColor): HSStreamDeckDevice;

    /**
     * Sets the LCD strip image above one encoder (Stream Deck Plus only; a no-op on other models).
     * @param encoder The encoder number, from `1` to `encoderColumns`
     * @param image An `HSImage` to display. It is resized to fit.
     * @returns self, for chaining
     */
    setScreenImage(encoder: number, image: HSImage): HSStreamDeckDevice;

    /**
     * Sets the callback for button press/release events. Replaces any previously set callback.
     *
     * The callback receives: this device, the button number, and whether it is now pressed.
     * @param fn The function to call on button events
     * @returns self, for chaining
     */
    onButton(fn: (device: HSStreamDeckDevice, button: number, isDown: boolean) => void): HSStreamDeckDevice;

    /**
     * Sets the callback for encoder press/release/rotation events (Stream Deck Plus only).
     * Replaces any previously set callback.
     *
     * The callback receives: this device, the encoder number, whether it is now pressed,
     * and two booleans indicating rotation direction (at most one is `true` per call).
     * @param fn The function to call on encoder events
     * @returns self, for chaining
     */
    onEncoder(fn: (device: HSStreamDeckDevice, encoder: number, isDown: boolean, turningLeft: boolean, turningRight: boolean) => void): HSStreamDeckDevice;

    /**
     * Sets the callback for LCD touch-screen events (Stream Deck Plus only). Replaces any
     * previously set callback.
     *
     * The callback receives: this device, the event type (`"shortPress"`, `"longPress"`, or
     * `"swipe"`), and the start/end X/Y coordinates (end coordinates are `0` unless swiping).
     * @param fn The function to call on screen events
     * @returns self, for chaining
     */
    onScreen(fn: (device: HSStreamDeckDevice, eventType: string, startX: number, startY: number, endX: number, endY: number) => void): HSStreamDeckDevice;

    /**
     * Stops delivering events and releases all callbacks. Called automatically when the
     * device is disconnected or the module shuts down.
     */
    destroy(): void;

    /**
     * The unique identifier assigned to this device object.
     */
    readonly identifier: string;

    /**
     * A human-readable description of the device model (e.g. `"Elgato Stream Deck (XL)"`).
     */
    readonly deckType: string;

    /**
     * The device's serial number.
     */
    readonly serialNumber: string;

    /**
     * The device's firmware version. Reads live from the hardware on every access.
     */
    readonly firmwareVersion: string;

    /**
     * The number of button columns.
     */
    readonly keyColumns: number;

    /**
     * The number of button rows.
     */
    readonly keyRows: number;

    /**
     * The total number of buttons (`keyColumns * keyRows`).
     */
    readonly keyCount: number;

    /**
     * The number of rotary encoders (Stream Deck Plus only; `0` on other models).
     */
    readonly encoderColumns: number;

    /**
     * The number of encoder rows (Stream Deck Plus only; `0` on other models).
     */
    readonly encoderRows: number;

    /**
     * The total number of encoders (`encoderColumns * encoderRows`).
     */
    readonly encoderCount: number;

    /**
     * The pixel dimensions required for button images.
     */
    readonly imageSize: HSSize;

}

/**
 * An event name for `hs.streamdeck.on()`, `hs.streamdeck.off()` and `hs.streamdeck.once()`
 *
 * - `"connected"`: A Stream Deck was connected
 * - `"disconnected"`: A Stream Deck was disconnected
 */
type HSStreamDeckEvent = "connected" | "disconnected";

/**
 * Module for running external processes
 */
declare namespace hs.task {
    /**
     * Create a new task
     * @param launchPath The full path to the executable to run
     * @param arguments An array of arguments to pass to the executable
     * @param onTermination Optional callback called when the task terminates with exit code and reason. If the program could not be started, exitReason is "launchFailed", exitCode is -1, and error describes why
     * @param environment Optional dictionary of environment variables for the task
     * @param onOutput Optional callback called when the task produces output; stream is "stdout" or "stderr"
     * @returns A task object. Call start() to begin execution.
     */
    function create(launchPath: string, arguments: string[], onTermination?: ((exitCode: number, exitReason: string, error?: string) => void) | null, environment?: Record<string, string> | null, onOutput?: ((stream: string, data: string) => void) | null): HSTask;

    /**
     * Create and run a task asynchronously
     * @param launchPath - Full path to the executable
     * @param args - Array of arguments
     * @param options - Options object or legacy callback
     * @param legacyStreamCallback - Legacy streaming callback
     * @returns The task's result. If the task exits with a non-zero status or is killed by a signal, the promise rejects with an Error that also has the result's exitCode, stdout, stderr and reason. If the program could not be started, the promise rejects with an Error whose reason is "launchFailed". If the task runs for longer than `options.timeout`, the promise rejects as soon as the time runs out, with an Error whose code is "ETIMEDOUT" and reason is "timeout", and whose stdout and stderr hold the output so far
     */
    function runAsync(launchPath: string, args: string[], options?: Object|Function, legacyStreamCallback?: Function): Promise<{exitCode: number, stdout: string, stderr: string}>;

    /**
     * Run a shell command asynchronously
     * @param command - Shell command to execute
     * @param options - Options (same as `hs.task.runAsync()`)
     * @returns The command's result
     */
    function shell(command: string, options?: Object): Promise<{exitCode: number, stdout: string, stderr: string}>;

    /**
     * Run multiple tasks in parallel
     * @param tasks - Array of task specifications: [{path, args, options}, ...]
     * @returns Array of results
     */
    function parallel(tasks: Array<{path?: string, launchPath?: string, args?: string[], options?: Object}>): Promise<Array<{exitCode: number, stdout: string, stderr: string}>>;

    /**
     * Create a task builder for fluent API
     * @param launchPath - Full path to the executable
     * @returns A new task builder
     */
    function builder(launchPath: string): TaskBuilder;

    /**
     * Run multiple tasks in sequence. Swift-retained storage for the JS implementation.
     */
    let sequence: ((...args: any[]) => any) | null;

    /**
     * TaskBuilder class. Swift-retained storage for the JS implementation.
     */
    let TaskBuilder: ((...args: any[]) => any) | null;

}

/**
 * Object representing an external process task
 */
declare class HSTask {
    /**
     * Start the task
     * @remarks A running task, and its callbacks, stay alive until it terminates, even if you don't keep a reference to it. Use `terminate()` to stop it early.
     * @returns The task object for chaining
     */
    start(): HSTask;

    /**
     * Terminate the task (send SIGTERM)
     */
    terminate(): void;

    /**
     * Terminate the task with extreme prejudice (send SIGKILL)
     */
    kill9(): void;

    /**
     * Terminate the task and the processes it started (send SIGTERM to its process group, then SIGKILL to any that are still running 5 seconds later)
     * @remarks Use this when the task starts other processes, as `/bin/sh -c` does for anything more than a single command. `terminate()` signals only the task's own process, so the processes it started keep running and, while they hold its output open, the task doesn't finish. A process that puts itself in a new process group or session, as a daemon does, isn't signalled.
     */
    terminateProcessGroup(): void;

    /**
     * Interrupt the task (send SIGINT)
     */
    interrupt(): void;

    /**
     * Pause the task (send SIGSTOP)
     */
    pause(): void;

    /**
     * Resume the task (send SIGCONT)
     */
    resume(): void;

    /**
     * Wait for the task to exit, blocking Hammerspoon until it does
     * @remarks Nothing else in your configuration runs while this waits: timers, hotkeys and other callbacks are delayed until it returns. Use `waitUntilExit()` to wait without blocking. A task that never finishes blocks Hammerspoon forever unless you give a timeout, so always give one where that would be a problem, e.g. in `hs.onShutdown`.
     * @param timeout The most time to wait, in seconds. Leave it out (or pass `null` or `Infinity`) to wait for as long as the task runs. `0` or a negative number doesn't wait.
     * @returns `true` if the task isn't running, `false` if it was still running when the time ran out
     */
    blockUntilExit(timeout?: number): boolean;

    /**
     * Wait for the task to exit, without blocking Hammerspoon
     * @param timeout The most time to wait, in seconds. Leave it out (or pass `null` or `Infinity`) to wait for as long as the task runs. `0` or a negative number doesn't wait.
     * @returns A Promise that resolves to `true` once the task isn't running (after its termination callback has been called, so all its output has been delivered), or to `false` if it was still running when the time ran out
     */
    waitUntilExit(timeout?: number): Promise<boolean>;

    /**
     * Write data to the task's stdin
     * @remarks The data is written in the background, in the order `sendInput()` was called, so a large write doesn't block Hammerspoon while the task reads it. It has no effect before the task has started, after it has finished, or after `closeInput()`.
     * @param data The string data to write
     */
    sendInput(data: string): void;

    /**
     * Close the task's stdin
     * @remarks Any data passed to `sendInput()` is still written before stdin is closed.
     */
    closeInput(): void;

    /**
     * Check if the task is currently running
     * @remarks true if the task is running, false otherwise
     */
    readonly isRunning: boolean;

    /**
     * The process ID of the running task
     * @remarks The value will be -1 if the task is not running
     */
    readonly pid: number;

    /**
     * The environment variables for the task
     * @remarks Can only be modified before calling start()
     */
    environment: Record<string, string>;

    /**
     * The working directory for the task
     * @remarks Can only be modified before calling start()
     */
    workingDirectory: string | null;

    /**
     * The termination status of the task
     * @remarks Returns the exit code, or nil if the task hasn't terminated
     */
    readonly terminationStatus: number | null;

    /**
     * The termination reason
     * @remarks Returns a string describing why the task terminated, or nil if still running: "exit" if the task exited, "uncaughtSignal" if a signal killed it, or "launchFailed" if its program could not be started
     */
    readonly terminationReason: string | null;

}

/**
 * TaskBuilder class for fluent task construction
 */
declare class TaskBuilder {
    /**
     * Add arguments
     * @param args - Arguments to add
     * @returns This builder, for chaining
     */
    withArgs(...args: string[]): TaskBuilder;

    /**
     * Set environment variables
     * @param environment - Environment variables
     * @returns This builder, for chaining
     */
    withEnvironment(environment: Object): TaskBuilder;

    /**
     * Set working directory
     * @param directory - Working directory path
     * @returns This builder, for chaining
     */
    inDirectory(directory: string): TaskBuilder;

    /**
     * Set output callback
     * @param callback - Output callback (stream, data) => {}
     * @returns This builder, for chaining
     */
    onOutput(callback: Function): TaskBuilder;

    /**
     * Set text to write to the task's standard input when it is run with run(). A task made with build() has to be given its input with sendInput() and closeInput() after start(), so build() throws if this has been set
     * @param input - Text to write to standard input
     * @returns This builder, for chaining
     */
    withInput(input: string): TaskBuilder;

    /**
     * Set the most time the task may run for when it is run with run(). A task made with build() can be given a timeout with waitUntilExit() and terminateProcessGroup(), so build() throws if this has been set
     * @param seconds - The most time the task may run for, in seconds (see the timeout option of `hs.task.runAsync()`)
     * @returns This builder, for chaining
     */
    withTimeout(seconds: number): TaskBuilder;

    /**
     * Build and run the task
     * @returns The task's result
     */
    run(): Promise<{exitCode: number, stdout: string, stderr: string}>;

    /**
     * Build the task without running
     * @returns The created task, not yet started
     */
    build(): HSTask;

}

/**
 * Module for creating and managing timers
 */
declare namespace hs.timer {
    /**
     * Create a new timer
     * @param interval The interval in seconds at which the timer should fire
     * @param callback A JavaScript function to call when the timer fires
     * @param continueOnError If true, the timer will continue running even if the callback throws an error
     * @returns A timer object. Call start() to begin the timer.
     */
    function create(interval: number, callback: () => void, continueOnError?: boolean): HSTimer;

    /**
     * Create and start a one-shot timer
     * @remarks The timer fires even if you don't keep a reference to it. Keep one if you might want to stop it.
     * @param seconds Number of seconds to wait before firing
     * @param callback A JavaScript function to call when the timer fires
     * @returns A timer object (already started)
     */
    function doAfter(seconds: number, callback: () => void): HSTimer;

    /**
     * Create and start a repeating timer
     * @remarks The timer keeps firing until `stop()` is called, even if you don't keep a reference to it.
     * @param interval The interval in seconds at which the timer should fire
     * @param callback A JavaScript function to call when the timer fires
     * @returns A timer object (already started)
     */
    function doEvery(interval: number, callback: () => void): HSTimer;

    /**
     * Create and start a timer that fires at a specific time
     * @param time Seconds since midnight (local time) when the timer should first fire
     * @param repeatInterval If provided, the timer will repeat at this interval. Pass 0 for one-shot.
     * @param callback A JavaScript function to call when the timer fires
     * @param continueOnError If true, the timer will continue running even if the callback throws an error
     * @returns A timer object (already started)
     */
    function doAt(time: number, repeatInterval: number, callback: () => void, continueOnError?: boolean): HSTimer;

    /**
     * Block execution for a specified number of microseconds (strongly discouraged)
     * @remarks This blocks the entire application and should be avoided. Use timers instead.
     * @param microseconds Number of microseconds to sleep
     */
    function usleep(microseconds: number): void;

    /**
     * Get the current time as seconds since the UNIX epoch with sub-second precision
     * @returns Fractional seconds since midnight, January 1, 1970 UTC
     */
    function secondsSinceEpoch(): number;

    /**
     * Get the number of nanoseconds since the system was booted (excluding sleep time)
     * @returns Nanoseconds since boot
     */
    function absoluteTime(): number;

    /**
     * Get the number of seconds since local midnight
     * @returns Seconds since midnight in the local timezone
     */
    function localTime(): number;

    /**
     * Converts minutes to seconds
     * @param n A number of minutes
     * @returns The equivalent number of seconds
     */
    function minutes(n: number): number;

    /**
     * Converts hours to seconds
     * @param n A number of hours
     * @returns The equivalent number of seconds
     */
    function hours(n: number): number;

    /**
     * Converts days to seconds
     * @param n A number of days
     * @returns The equivalent number of seconds
     */
    function days(n: number): number;

    /**
     * Converts weeks to seconds
     * @param n A number of weeks
     * @returns The equivalent number of seconds
     */
    function weeks(n: number): number;

    /**
     * Repeat a function/lambda until a given predicate function/lambda returns true
     * @param predicateFn A function/lambda to test if the timer should continue. Return True to end the timer, False to continue it
     * @param actionFn A function/lambda to call until the predicateFn returns true
     * @param checkInterval How often, in seconds, to call actionFn
     * @returns The HSTimer object driving this loop
     */
    function doUntil(predicateFn: any, actionFn: any, checkInterval: any): HSTimer;

    /**
     * Repeat a function/lambda while a given predicate function/lambda returns true
     * @param predicateFn A function/lambda to test if the timer should continue. Return True to continue the timer, False to end it
     * @param actionFn A function/lambda to call while the predicateFn returns true
     * @param checkInterval How often, in seconds, to call actionFn
     * @returns The HSTimer object driving this loop
     */
    function doWhile(predicateFn: any, actionFn: any, checkInterval: any): HSTimer;

    /**
     * Wait to call a function/lambda until a given predicate function/lambda returns true
     * @param predicateFn A function/lambda to test if the actionFn should be called. Return True to call the actionFn, False to continue waiting
     * @param actionFn A function/lambda to call when the predicateFn returns true. This will only be called once and then the timer will stop.
     * @param checkInterval How often, in seconds, to call predicateFn
     * @returns The HSTimer object driving this loop
     */
    function waitUntil(predicateFn: any, actionFn: any, checkInterval: any): HSTimer;

    /**
     * Wait to call a function/lambda until a given predicate function/lambda returns false
     * @param predicateFn A function/lambda to test if the actionFn should be called. Return False to call the actionFn, True to continue waiting
     * @param actionFn A function/lambda to call when the predicateFn returns False. This will only be called once and then the timer will stop.
     * @param checkInterval How often, in seconds, to call predicateFn
     * @returns The HSTimer object driving this loop
     */
    function waitWhile(predicateFn: any, actionFn: any, checkInterval: any): HSTimer;

}

/**
 * Object representing a timer. You should not instantiate these yourself, but rather, use the methods in hs.timer to create them for you.
 */
declare class HSTimer {
    /**
     * Start the timer
     * @remarks A running timer keeps firing until it is stopped, even if you don't keep a reference to it
     * @returns The HSTimer object, for chaining
     */
    start(): HSTimer;

    /**
     * Stop the timer
     * @returns The HSTimer object, for chaining
     */
    stop(): HSTimer;

    /**
     * Immediately fire the timer's callback
     * @returns The HSTimer object, for chaining
     */
    fire(): HSTimer;

    /**
     * Check if the timer is currently running
     * @returns true if the timer is running, false otherwise
     */
    running(): boolean;

    /**
     * Get the number of seconds until the timer next fires
     * @returns Seconds until next trigger, or a negative value if the timer is not running
     */
    nextTrigger(): number;

    /**
     * Set when the timer should next fire
     * @param seconds Number of seconds from now when the timer should fire
     */
    setNextTrigger(seconds: number): void;

    /**
     * The timer's interval in seconds
     */
    readonly interval: number;

    /**
     * Whether the timer repeats
     */
    readonly repeats: boolean;

}

/**
 * Translate text between languages using the macOS on-device Translation framework.
 *
 * Language identifiers use BCP-47 format (e.g. `"en"`, `"fr"`, `"zh-Hans"`).
 * Call `hs.translation.supportedLanguages()` to list every language the framework
 * recognises, and `hs.translation.status()` to check whether a specific pair is
 * installed and ready for offline use.
 *
 * Language packs are downloaded through
 * **System Settings → General → Language & Region → Translation Languages**.
 * `hs.translation` cannot trigger downloads programmatically; `session()` returns
 * `null` when the requested pair is not yet installed.
 *
 * ## Quick start
 *
 * ```js
 * hs.translation.status("en", "fr").then(s => {
 *     if (s === "installed") {
 *         const session = hs.translation.session("en", "fr")
 *         session.translate("Good morning").then(r => console.log(r))
 *     } else {
 *         console.log("Install en→fr in System Settings → Language & Region → Translation Languages")
 *     }
 * })
 * ```
 */
declare namespace hs.translation {
    /**
     * All language codes supported by the on-device translation engine.
     *
     * Resolves to an array of BCP-47 identifiers (e.g. `["ar", "de", "en", "es", "fr"]`).
     * This covers every language the framework knows about, regardless of whether
     * the packs are installed locally. Use `status()` to distinguish installed
     * pairs from merely supported ones.
     * @returns Resolves to an array of BCP-47 language code strings.
     */
    function supportedLanguages(): Promise<string[]>;

    /**
     * Check the installation status of a language pair.
     *
     * Resolves to one of three strings:
     * - `"installed"` — downloaded and ready for offline translation.
     * - `"supported"` — available but not yet downloaded.
     * - `"unsupported"` — not available on this system.
     * @param sourceLanguage BCP-47 code of the source language (e.g. `"en"`).
     * @param targetLanguage BCP-47 code of the target language (e.g. `"fr"`).
     * @returns Resolves to `"installed"`, `"supported"`, or `"unsupported"`.
     */
    function status(sourceLanguage: string, targetLanguage: string): Promise<string>;

    /**
     * Create a translation session for a language pair.
     *
     * Returns an `HSTranslationSession`, or `null` if the system is running macOS
     * older than 26.0.
     * @param sourceLanguage BCP-47 code of the source language (e.g. `"en"`).
     * @param targetLanguage BCP-47 code of the target language (e.g. `"fr"`).
     * @returns An `HSTranslationSession`, or `null` on unsupported versions of macOS.
     */
    function session(sourceLanguage: string, targetLanguage: string): HSTranslationSession | null;

}

/**
 * JavaScript-visible API for a translation session bound to a specific language pair.
 */
declare class HSTranslationSession {
    /**
     * Translate a string from the session's source language to its target language.
     * @param text The text to translate.
     * @returns A Promise resolving to the translated string, or rejecting with an error message if translation fails.
     */
    translate(text: string): Promise<string>;

    /**
     * BCP-47 identifier of the source language (e.g. `"en"`).
     */
    readonly sourceLanguage: string;

    /**
     * BCP-47 identifier of the target language (e.g. `"fr"`).
     */
    readonly targetLanguage: string;

}

/**
 * # hs.ui
 *
 * **Create custom user interfaces, alerts, dialogs, and file pickers**
 *
 * The `hs.ui` module provides a set of tools for creating custom user interfaces
 * in Hammerspoon with SwiftUI-like declarative syntax.
 *
 * ## Key Features
 *
 * - **Custom Windows**: Build custom UI windows with shapes, text, and layouts
 * - **Alerts**: Display temporary on-screen notifications
 * - **Dialogs**: Show modal dialogs with custom buttons and callbacks
 * - **Text Input**: Prompt users for text input
 * - **File Pickers**: Let users select files or directories
 * - **Reactive Colors**: Pass an `HSColor` object to `.fill()`, `.stroke()`, or `.foregroundColor()`,
 *   then call `.replaceWithColor()` or `.replaceWithHex()` on it from any callback to re-render the canvas automatically
 * - **Reactive Text**: Create a string with `hs.ui.string()`, pass it to `.text()`,
 *   then call `.set()` on it to update the displayed content live
 * - **Reactive Images**: Pass an `HSImage` object to `.image()`, then call `.replaceWithImage()` or `.replaceFromFile()` on it
 *   to swap the image without rebuilding the window
 *
 * ## Basic Examples
 *
 * ### Simple Alert
 * ```javascript
 * hs.ui.alert("Task completed!")
 *     .duration(3)
 *     .show();
 * ```
 *
 * ### Dialog with Buttons
 * ```javascript
 * hs.ui.dialog("Save changes?")
 *     .informativeText("Your document has unsaved changes.")
 *     .buttons(["Save", "Don't Save", "Cancel"])
 *     .onButton((index) => {
 *         if (index === 0) console.log("Saving...");
 *     })
 *     .show();
 * ```
 *
 * ### Text Input Prompt
 * ```javascript
 * hs.ui.textPrompt("Enter your name")
 *     .defaultText("John Doe")
 *     .onButton((buttonIndex, text) => {
 *         console.log("User entered: " + text);
 *     })
 *     .show();
 * ```
 *
 * ### File Picker
 * ```javascript
 * hs.ui.filePicker()
 *     .message("Choose a file")
 *     .allowedFileTypes(["txt", "md"])
 *     .onSelection((path) => {
 *         if (path) console.log("Selected: " + path);
 *     })
 *     .show();
 * ```
 *
 * ### Custom Window
 * ```javascript
 * hs.ui.window({x: 100, y: 100, w: 300, h: 200})
 *     .vstack()
 *         .spacing(10)
 *         .padding(20)
 *         .text("Hello, World!")
 *             .font(HSFont.title())
 *             .foregroundColor("#FFFFFF")
 *         .rectangle()
 *             .fill("#4A90E2")
 *             .cornerRadius(10)
 *             .frame({w: "100%", h: 60})
 *     .end()
 *     .backgroundColor("#2C3E50")
 *     .show();
 * ```
 *
 * ### Reactive Color on Hover
 * ```javascript
 * // Create a mutable color, then mutate it inside the hover callback
 * const btnColor = HSColor.hex("#4A90E2");
 *
 * hs.ui.window({x: 100, y: 100, w: 160, h: 60})
 *     .rectangle()
 *         .fill(btnColor)
 *         .cornerRadius(8)
 *         .frame({w: "100%", h: "100%"})
 *         .onHover((isHovered) => {
 *             btnColor.replaceWithHex(isHovered ? "#E24A4A" : "#4A90E2");
 *         })
 *     .show();
 * ```
 *
 * ### Reactive Text on Hover
 * ```javascript
 * // Create a mutable string, then mutate it inside the hover callback
 * const label = hs.ui.string("Move your mouse here");
 *
 * hs.ui.window({x: 100, y: 200, w: 220, h: 50})
 *     .text(label)
 *         .font(HSFont.body())
 *         .foregroundColor("#FFFFFF")
 *         .onHover((isHovered) => {
 *             label.set(isHovered ? "You're hovering!" : "Move your mouse here");
 *         })
 *     .show();
 * ```
 *
 * ### Reactive Image on Click
 * ```javascript
 * // Toggle between two system icons on each click
 * const icon = HSImage.fromName("NSStatusAvailable");
 *
 * hs.ui.window({x: 100, y: 300, w: 80, h: 80})
 *     .image(icon)
 *         .resizable()
 *         .aspectRatio("fit")
 *         .frame({w: 64, h: 64})
 *         .onClick(() => {
 *             const next = (icon.name === "NSStatusAvailable")
 *                 ? HSImage.fromName("NSStatusUnavailable")
 *                 : HSImage.fromName("NSStatusAvailable");
 *             icon.replaceWithImage(next);
 *         })
 *     .show();
 * ```
 *
 * ## Complete Example: Status Dashboard
 *
 * Here's a more complex example showing how to build an interactive status dashboard
 * that combines multiple UI elements:
 *
 * ```javascript
 * // Create a status dashboard window
 * const statusWindow = hs.ui.window({x: 100, y: 100, w: 400, h: 500})
 *     .vstack()
 *         .spacing(15)
 *         .padding(20)
 *
 *         // Header
 *         .text("System Status Dashboard")
 *             .font(HSFont.largeTitle())
 *             .foregroundColor("#FFFFFF")
 *
 *         // Status cards
 *         .hstack()
 *             .spacing(10)
 *             .vstack()
 *                 .spacing(5)
 *                 .rectangle()
 *                     .fill("#4CAF50")
 *                     .cornerRadius(8)
 *                     .frame({w: 180, h: 100})
 *                 .text("CPU: 45%")
 *                     .font(HSFont.headline())
 *                     .foregroundColor("#FFFFFF")
 *             .end()
 *             .vstack()
 *                 .spacing(5)
 *                 .rectangle()
 *                     .fill("#2196F3")
 *                     .cornerRadius(8)
 *                     .frame({w: 180, h: 100})
 *                 .text("Memory: 8.2GB")
 *                     .font(HSFont.headline())
 *                     .foregroundColor("#FFFFFF")
 *             .end()
 *         .end()
 *
 *         // Activity indicator with image
 *         .hstack()
 *             .spacing(10)
 *             .image(HSImage.fromName("NSComputer"))
 *                 .resizable()
 *                 .aspectRatio("fit")
 *                 .frame({w: 64, h: 64})
 *             .vstack()
 *                 .text("System Running")
 *                     .font(HSFont.title())
 *                 .text("All services operational")
 *                     .font(HSFont.caption())
 *                     .foregroundColor("#A0A0A0")
 *             .end()
 *         .end()
 *
 *         // Circle status indicators
 *         .hstack()
 *             .spacing(20)
 *             .circle()
 *                 .fill("#4CAF50")
 *                 .frame({w: 30, h: 30})
 *             .circle()
 *                 .fill("#FFC107")
 *                 .frame({w: 30, h: 30})
 *             .circle()
 *                 .fill("#F44336")
 *                 .frame({w: 30, h: 30})
 *         .end()
 *     .end()
 *     .backgroundColor("#2C3E50");
 *
 * // Show the dashboard
 * statusWindow.show();
 *
 * // Later, interact with dialogs
 * hs.ui.dialog("Shutdown system?")
 *     .informativeText("This will close all applications.")
 *     .buttons(["Shutdown", "Cancel"])
 *     .onButton((index) => {
 *         if (index === 0) {
 *             hs.ui.alert("Shutting down...")
 *                 .duration(3)
 *                 .show();
 *         }
 *     })
 *     .show();
 * ```
 *
 * ## Complete Example: Reactive Hover Card
 *
 * Demonstrates reactive colors and reactive text together — a single `.onHover()`
 * callback updates both the fill color of a shape and the content of a text label:
 *
 * ```javascript
 * const cardColor = HSColor.hex("#3498DB");
 * const cardLabel = hs.ui.string("Hover the card");
 *
 * hs.ui.window({x: 100, y: 100, w: 220, h: 120})
 *     .vstack()
 *         .spacing(12)
 *         .padding(16)
 *         .rectangle()
 *             .fill(cardColor)
 *             .cornerRadius(10)
 *             .frame({w: "100%", h: 60})
 *             .onHover((isHovered) => {
 *                 cardColor.replaceWithHex(isHovered ? "#E74C3C" : "#3498DB");
 *                 cardLabel.set(isHovered ? "You found it!" : "Hover the card");
 *             })
 *         .text(cardLabel)
 *             .font(HSFont.headline())
 *             .foregroundColor("#FFFFFF")
 *     .end()
 *     .backgroundColor("#1A252F")
 *     .show();
 * ```
 */
declare namespace hs.ui {
    /**
     * Create a custom UI window
     *
     * Creates a borderless window that can contain custom UI elements built using a declarative,
     * SwiftUI-like syntax with shapes, text, and layout containers.
     *
     * The window is placed in the same screen coordinates as `hs.screen` and `hs.window`:
     * `y = 0` is the top of the primary screen, and `y` increases downward. Like `hs.window`'s
     * `frame`, the rect is the whole window, including its title bar if it has one.
     * @param rect The window's frame: an HSRect (e.g. a screen's `frame`) or a dictionary with keys `x`, `y`, `w`, `h` (all numbers)
     * @returns An `HSUIWindow` object for chaining
     */
    function window(rect: HSRect | {x: number, y: number, w: number, h: number}): HSUIWindow;

    /**
     * Create a temporary on-screen alert
     *
     * Displays a temporary notification that automatically dismisses after the specified duration.
     * Similar to the old `hs.alert` module but with more features.
     * @param message The message text to display
     * @returns An `HSUIAlert` object for chaining
     */
    function alert(message: string): HSUIAlert;

    /**
     * Create a modal dialog with buttons
     *
     * Shows a blocking dialog with customizable message, informative text, and buttons.
     * Use the callback to handle button presses.
     * @param message The main message text
     * @returns An `HSUIDialog` object for chaining
     */
    function dialog(message: string): HSUIDialog;

    /**
     * Create a text input prompt
     *
     * Shows a modal dialog with a text input field. The callback receives the button index
     * and the entered text.
     * @param message The prompt message
     * @returns An `HSUITextPrompt` object for chaining
     */
    function textPrompt(message: string): HSUITextPrompt;

    /**
     * Create a reactive string for binding text element content to a dynamic value
     *
     * An `HSString` is a reactive value container. When passed to `.text()`,
     * the canvas automatically re-renders whenever `.set()` is called from JavaScript.
     * @param initialValue The starting string value
     * @returns An `HSString` object whose value can be updated with `.set()`
     */
    function string(initialValue: string): HSString;

    /**
     * Create a file or directory picker
     *
     * Shows a standard macOS file picker dialog. Can be configured to select files,
     * directories, or both, with support for file type filtering and multiple selection.
     * @returns An `HSUIFilePicker` object for chaining
     */
    function filePicker(): HSUIFilePicker;

    /**
     * Create a web browser element for embedding in `hs.ui.window` (macOS 26+)
     *
     * Returns a `UIWebView` element that you configure and then embed in any `hs.ui.window`
     * via `.webview(element)`. The element fills the available space inside the window layout.
     * Keep a reference to call navigation methods after the window is shown.
     * @returns A `UIWebView` element for configuration and embedding
     */
    function webview(): UIWebView;

}

/**
 * # HSUIWindow
 *
 * **A custom window with declarative UI building**
 *
 * `HSUIWindow` allows you to create custom windows with a SwiftUI-like
 * declarative syntax. Build interfaces using shapes, text, images, and layout containers.
 *
 * ** Note: ** A shown window stays on screen, with its callbacks, until it's hidden or destroyed,
 * even if you don't keep a reference to it. Clicking the macOS close button only **hides** the
 * window (firing the `onHide()` callback, if you have one configured) — it does not destroy the
 * window while you hold a reference to it in JavaScript, so you can show it again. Call
 * `destroy()` explicitly (for example from within an `onHide()` handler) if you want to release
 * it sooner. See `onShow()`, `onHide()`, and `onDestroy()` below for the full set of lifecycle
 * callbacks.
 *
 * ## Building UI Elements
 *
 * - **Shapes**: `rectangle()`, `circle()`
 * - **Text**: `text(content)`
 * - **Buttons**: `button(label)` — uses SwiftUI's native Button for press-state feedback
 * - **Images**: `image(imageValue)`
 * - **Video**: `video(videoValue)`
 * - **Layout**: `vstack()`, `hstack()`, `zstack()`, `spacer()`
 *
 * ## Modifying Elements
 *
 * - **Shape modifiers**: `fill()`, `stroke()`, `strokeWidth()`, `cornerRadius()`
 * - **Text modifiers**: `font()`, `foregroundColor()`
 * - **Image modifiers**: `resizable()`, `aspectRatio(mode)`
 * - **Layout modifiers**: `frame()`, `opacity()`, `padding()`, `spacing()`
 *
 * ## Examples
 *
 * **Simple window with text and shapes:**
 * ```javascript
 * hs.ui.window({x: 100, y: 100, w: 300, h: 200})
 *     .vstack()
 *         .spacing(10)
 *         .padding(20)
 *         .text("Dashboard")
 *             .font(HSFont.largeTitle())
 *             .foregroundColor("#FFFFFF")
 *         .rectangle()
 *             .fill("#4A90E2")
 *             .cornerRadius(10)
 *             .frame({w: "90%", h: 80})
 *     .end()
 *     .backgroundColor("#2C3E50")
 *     .show();
 * ```
 *
 * **Window with image:**
 * ```javascript
 * const img = HSImage.fromPath("~/Pictures/photo.jpg")
 * hs.ui.window({x: 100, y: 100, w: 400, h: 300})
 *     .vstack()
 *         .padding(20)
 *         .image(img)
 *             .resizable()
 *             .aspectRatio("fit")
 *             .frame({w: 360, h: 240})
 *     .end()
 *     .show();
 * ```
 */
declare class HSUIWindow {
    /**
     * Show the window, bringing it to the front and restoring it if it's minimized
     * @remarks A shown window, and its callbacks, stay alive until it's hidden, closed or destroyed, even if you don't keep a reference to it
     * @returns Self for chaining
     */
    show(): HSUIWindow;

    /**
     * Hide the window without destroying it
     * @remarks The window and its contents are kept, so `show()` puts the same window back where it was. Call `destroy()` to release them.
     */
    hide(): void;

    /**
     * Destroy the window
     */
    destroy(): void;

    /**
     * Set a callback to fire after the window is shown
     * @param callback A JavaScript function called after the window becomes visible
     * @returns Self for chaining
     */
    onShow(callback: () => void): HSUIWindow;

    /**
     * Set a callback to fire when the window is hidden
     *
     * Fires when `hide()` is called, **and** when the user clicks the macOS close
     * button — clicking that button only hides the window from Hammerspoon's
     * perspective (see the class-level note above), so this is the callback that reacts
     * to it. Does not fire when the window is destroyed via `destroy()` — use
     * `onDestroy()` for that.
     * @param callback A JavaScript function called after the window is hidden
     * @returns Self for chaining
     */
    onHide(callback: () => void): HSUIWindow;

    /**
     * Set a callback to fire after the window is destroyed via `destroy()`
     *
     * Only fires when `destroy()` is called explicitly — whether directly, or from
     * within an `onHide()` handler. It does **not** fire when the user clicks the macOS
     * close button by itself; that only hides the window, so use `onHide()` to react to
     * the button click, and call `destroy()` from that handler if you also want to
     * release the window.
     * @param callback A JavaScript function called after the window is destroyed
     * @returns Self for chaining
     */
    onDestroy(callback: () => void): HSUIWindow;

    /**
     * Move and/or resize the window
     *
     * Works on borderless windows too, and needs no Accessibility permission. Can be called
     * before or after `show()`.
     * @remarks Elements given a percentage or `fill` in `frame()`, and those that fill by default
     * @param rect An HSRect or a `{x, y, w, h}` dictionary for the whole window, title bar included, in the same screen coordinates as `hs.ui.window()` and `hs.screen`. Any keys left out of a dictionary keep their current value
     * @returns Self for chaining
     */
    setFrame(rect: HSRect | {x?: number, y?: number, w?: number, h?: number}): HSUIWindow;

    /**
     * Get the window's frame
     *
     * Once the window is shown, this is where it actually is, which can differ from what was asked
     * for: it's never smaller than its content needs, and the user may have moved or resized it.
     * Before the first `show()`, it's the frame the window will be shown with, as long as the
     * content fits.
     * @returns An HSRect for the whole window, title bar included, in the same screen coordinates as `hs.ui.window()` and `hs.screen`
     */
    getFrame(): HSRect;

    /**
     * Show or hide the window's title bar
     *
     * By default windows have a title bar. Pass `false` to create a borderless window.
     * `.closable()`, `.miniaturizable()`, and `.allowResize()` only take visual effect
     * when the window is titled.
     * @param show Pass `false` to make the window borderless
     * @returns Self for chaining
     */
    titled(show: boolean): HSUIWindow;

    /**
     * Allow or prevent the window from taking keyboard focus
     *
     * By default a titled window can take keyboard focus and a borderless one (`.titled(false)`)
     * cannot, so text fields and web views in a borderless window don't receive typing.
     * Pass `true` to let a borderless window take focus, or `false` to keep a titled
     * window from taking it. Can be called before or after `show()`; it changes whether
     * the window can take focus, not whether it has it right now.
     *
     * Keystrokes only reach the window while Hammerspoon is the active application.
     * Clicking the window activates Hammerspoon.
     * @param enable Pass `true` to let the window take keyboard focus, `false` to prevent it
     * @returns Self for chaining
     */
    allowKeyboardFocus(enable: boolean): HSUIWindow;

    /**
     * Show or hide the close button on the window
     *
     * Requires `.titled(true)` to be visible. Enabled by default.
     * @param show Pass `false` to hide the close button
     * @returns Self for chaining
     */
    closable(show: boolean): HSUIWindow;

    /**
     * Show or hide the miniaturize (yellow) button on the window
     *
     * Requires `.titled(true)` to be visible. Enabled by default.
     * @param show Pass `false` to hide the miniaturize button
     * @returns Self for chaining
     */
    miniaturizable(show: boolean): HSUIWindow;

    /**
     * Allow or prevent the user from resizing the window
     *
     * Enabled by default. Only has a visual effect when `.titled(true)` is also set.
     * @param enable Pass `false` to prevent the user from resizing the window
     * @returns Self for chaining
     */
    allowResize(enable: boolean): HSUIWindow;

    /**
     * Make the first click on the window act on its content
     *
     * Normally a click on a web view in a window that isn't focused, or while Hammerspoon isn't
     * the active app, only focuses the window, and a second click is needed to press a button
     * or follow a link on the page. With this enabled, that first click focuses the window and
     * also reaches the page, which is what a floating panel or overlay usually wants. Elements
     * such as `.button()` already take the first click either way. Off by default.
     * @param enable Pass `true` to make the first click reach the window's content
     * @returns Self for chaining
     */
    acceptFirstClick(enable: boolean): HSUIWindow;

    /**
     * Set the text shown in the window's title bar
     *
     * Only visible when `.titled(true)` is set (the default). Can be called before or after `show()`.
     * @param text The title bar text
     * @returns Self for chaining
     */
    windowTitle(text: string): HSUIWindow;

    /**
     * Set the window stacking level
     *
     * Controls where this window sits in the macOS window hierarchy.
     * Supported values:
     * - `"normal"` — regular app window, sits with other app windows (default)
     * - `"floating"` — floats above all normal windows
     * - `"screenSaver"` — above the screen saver layer
     * - `"dock"` — same level as the Dock
     * - `"status"` — status bar level
     * - `"popUpMenu"` — pop-up menu level
     *
     * Can be called before or after `show()`.
     * @param name The level name
     * @returns Self for chaining
     */
    level(name: "normal" | "floating" | "screenSaver" | "dock" | "status" | "popUpMenu"): HSUIWindow;

    /**
     * Set how the window behaves with Spaces, fullscreen apps and window cycling, from a single behavior name
     *
     * The names (which map to `NSWindow.CollectionBehavior`) are:
     * - `"default"` — the system default
     * - `"canJoinAllSpaces"` — appears on every Space
     * - `"moveToActiveSpace"` — moves to the active Space when shown
     * - `"managed"` — participates in Spaces and Exposé (the default for normal windows)
     * - `"transient"` — floats in Spaces and is hidden by Exposé
     * - `"stationary"` — unaffected by Exposé
     * - `"participatesInCycle"` / `"ignoresCycle"` — whether ⌘` cycles to the window
     * - `"fullScreenPrimary"` / `"fullScreenAuxiliary"` / `"fullScreenNone"` — how the window relates to fullscreen apps;
     *   `"fullScreenAuxiliary"` lets it appear over another app's fullscreen Space
     * - `"fullScreenAllowsTiling"` / `"fullScreenDisallowsTiling"` — whether it can be tiled in fullscreen
     *
     * Use `behaviorList()` to combine several. An unknown name is logged and leaves the behavior unchanged.
     * Can be called before or after `show()`.
     * @param name The behavior name
     * @returns Self for chaining
     */
    behavior(name: "default" | "canJoinAllSpaces" | "moveToActiveSpace" | "managed" | "transient" | "stationary" | "participatesInCycle" | "ignoresCycle" | "fullScreenPrimary" | "fullScreenAuxiliary" | "fullScreenNone" | "fullScreenAllowsTiling" | "fullScreenDisallowsTiling"): HSUIWindow;

    /**
     * Set how the window behaves with Spaces, fullscreen apps and window cycling, from a combination of behavior names
     *
     * See `behavior()` for the names. Some can't be combined, because AppKit treats them as mutually exclusive:
     * `"canJoinAllSpaces"` with `"moveToActiveSpace"`; any two of `"managed"`, `"transient"` and `"stationary"`;
     * `"participatesInCycle"` with `"ignoresCycle"`; any two of the `"fullScreen…"` Primary/Auxiliary/None names;
     * and `"fullScreenAllowsTiling"` with `"fullScreenDisallowsTiling"`. Combining them throws, leaving the
     * behavior unchanged. Unknown names are logged and ignored. Can be called before or after `show()`.
     * @param names The behavior names to combine, or an empty array for the system default
     * @returns Self for chaining
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    behaviorList(names: string[]): HSUIWindow;

    /**
     * Set the window's background color
     *
     * By default the window has the standard macOS window background, which follows the system's
     * light or dark appearance, as does text with no `foregroundColor()`. Pass `"clear"` for a
     * transparent window, e.g. for an overlay. When you set a fixed color, also set the text
     * colors, or text may be unreadable in one of the appearances.
     * @param colorValue A hex color string (e.g. "#FF0000"), `"clear"` for a transparent background, or an HSColor object
     * @returns Self for chaining
     */
    backgroundColor(colorValue: string | HSColor): HSUIWindow;

    /**
     * Add a rectangle shape
     * @returns Self for chaining (apply modifiers like `fill()`, `frame()`)
     */
    rectangle(): HSUIWindow;

    /**
     * Add a circle shape
     * @returns Self for chaining (apply modifiers like `fill()`, `frame()`)
     */
    circle(): HSUIWindow;

    /**
     * Add a text element
     * @param content The text to display — a plain JS string for static text, or an `HSString` object (from `hs.ui.string()`) for reactive text
     * @returns Self for chaining (apply modifiers like `font()`, `foregroundColor()`)
     */
    text(content: string | HSString): HSUIWindow;

    /**
     * Add an image element
     * @param imageValue Image as HSImage object
     * @returns Self for chaining (apply modifiers like `resizable()`, `aspectRatio()`, `frame()`)
     */
    image(imageValue: HSImage): HSUIWindow;

    /**
     * Add a video element
     *
     * Renders a SwiftUI `VideoPlayer` for the given `HSVideo`. Keep a reference to the
     * `HSVideo` object to control playback (`play()`, `pause()`, `seek()`, `volume`) after
     * the window is shown.
     * @param videoValue Video as an HSVideo object
     * @returns Self for chaining (apply modifiers like `frame()`, `opacity()`)
     */
    video(videoValue: HSVideo): HSUIWindow;

    /**
     * Add a button element
     * @param label The button label — a plain JS string for static text, or an `HSString` object (from `hs.ui.string()`) for reactive text
     * @returns Self for chaining (apply `.fill()`, `.cornerRadius()`, `.font()`, `.foregroundColor()`, `.frame()`, `.onClick()` etc.)
     */
    button(label: string | HSString): HSUIWindow;

    /**
     * Begin a vertical stack (elements arranged top to bottom)
     *
     * There are two ways to fill a container. Either add its children after this call and close it
     * with `end()`, or pass a function that adds them: it's called straight away with this window,
     * and the container is closed automatically when it returns (or throws). Containers can be nested
     * to any depth either way, and the two styles can be mixed. After a content function, the
     * container itself is the current element, so modifiers chained after the call (`padding()`,
     * `spacing()`) apply to it.
     * @param content Adds the container's children; omit it to use `end()` instead
     * @returns Self for chaining (call `end()` when done, unless `content` was given)
     */
    vstack(content?: (window: HSUIWindow) => void): HSUIWindow;

    /**
     * Begin a horizontal stack (elements arranged left to right)
     *
     * There are two ways to fill a container. Either add its children after this call and close it
     * with `end()`, or pass a function that adds them: it's called straight away with this window,
     * and the container is closed automatically when it returns (or throws). Containers can be nested
     * to any depth either way, and the two styles can be mixed. After a content function, the
     * container itself is the current element, so modifiers chained after the call (`padding()`,
     * `spacing()`) apply to it.
     * @param content Adds the container's children; omit it to use `end()` instead
     * @returns Self for chaining (call `end()` when done, unless `content` was given)
     */
    hstack(content?: (window: HSUIWindow) => void): HSUIWindow;

    /**
     * Begin a z-stack (overlapping elements)
     *
     * There are two ways to fill a container. Either add its children after this call and close it
     * with `end()`, or pass a function that adds them: it's called straight away with this window,
     * and the container is closed automatically when it returns (or throws). Containers can be nested
     * to any depth either way, and the two styles can be mixed. After a content function, the
     * container itself is the current element, so modifiers chained after the call (`padding()`,
     * `spacing()`) apply to it.
     * @param content Adds the container's children; omit it to use `end()` instead
     * @returns Self for chaining (call `end()` when done, unless `content` was given)
     */
    zstack(content?: (window: HSUIWindow) => void): HSUIWindow;

    /**
     * Add flexible spacing that expands to fill available space
     * @returns Self for chaining
     */
    spacer(): HSUIWindow;

    /**
     * Embed a web browser element created with `hs.ui.webview()` (macOS 26+)
     *
     * The element fills the available space in the window layout.
     * Keep a reference to the element to call navigation methods after the window is shown.
     * @param element A `UIWebView` created via `hs.ui.webview()`
     * @returns Self for chaining
     */
    webview(element: UIWebView): HSUIWindow;

    /**
     * End the current layout container
     * @returns Self for chaining
     */
    end(): HSUIWindow;

    /**
     * Fill a shape with a color
     * @param colorValue A hex color string (e.g. "#FF0000") or an HSColor object
     * @returns Self for chaining
     */
    fill(colorValue: string | HSColor): HSUIWindow;

    /**
     * Add a stroke (border) to a shape
     * @param colorValue A hex color string (e.g. "#FF0000") or an HSColor object
     * @returns Self for chaining
     */
    stroke(colorValue: string | HSColor): HSUIWindow;

    /**
     * Set the stroke width
     * @param width Width in points
     * @returns Self for chaining
     */
    strokeWidth(width: number): HSUIWindow;

    /**
     * Round the corners of a shape
     * @param radius Corner radius in points
     * @returns Self for chaining
     */
    cornerRadius(radius: number): HSUIWindow;

    /**
     * Set the frame (size) of an element
     *
     * A number of points is a fixed size, which the element keeps however the window is resized;
     * the window can't be made smaller than its fixed-size content. A percentage, like `"50%"`, is
     * that share of the element's stack (or of the window, for the window's outermost element),
     * and follows it as the window is resized. Along a `vstack` or `hstack`, it's a share of the
     * space left after the stack's spacing, so percentages that add up to 100% fill it exactly. `"fill"` (or `"100%"`) takes whatever space the
     * stack has left over, shared evenly with any other elements that fill.
     *
     * A dimension left out keeps the element's own size: text and buttons take the size their
     * text needs, images their image's size, and shapes fill the space they're offered.
     * @param dict The width and/or height, each a number of points, a percentage string like "50%", or "fill"
     * @returns Self for chaining
     */
    frame(dict: {w?: number | string, h?: number | string}): HSUIWindow;

    /**
     * Set the opacity of an element
     * @param value Opacity from 0.0 (transparent) to 1.0 (opaque)
     * @returns Self for chaining
     */
    opacity(value: number): HSUIWindow;

    /**
     * Set the font for a text element
     * @param font An HSFont object (e.g., `HSFont.title()`)
     * @returns Self for chaining
     */
    font(font: HSFont): HSUIWindow;

    /**
     * Set the text color
     * @param colorValue A hex color string (e.g. "#FF0000") or an HSColor object
     * @returns Self for chaining
     */
    foregroundColor(colorValue: string | HSColor): HSUIWindow;

    /**
     * Make an image resizable (allows it to scale with frame size)
     * @returns Self for chaining
     */
    resizable(): HSUIWindow;

    /**
     * Set the aspect ratio mode for an image
     * @param mode "fit" (scales to fit within frame) or "fill" (scales to fill frame)
     * @returns Self for chaining
     */
    aspectRatio(mode: string): HSUIWindow;

    /**
     * Add padding around a layout container
     * @param value Padding in points
     * @returns Self for chaining
     */
    padding(value: number): HSUIWindow;

    /**
     * Set spacing between elements in a stack
     * @param value Spacing in points
     * @returns Self for chaining
     */
    spacing(value: number): HSUIWindow;

    /**
     * Set a callback to fire when the element is clicked
     * @param callback A JavaScript function to call on click
     * @returns Self for chaining
     */
    onClick(callback: () => void): HSUIWindow;

    /**
     * Set a callback to fire when the cursor enters or leaves the element
     * @param callback A JavaScript function called with `true` when the cursor enters and `false` when it leaves
     * @returns Self for chaining
     */
    onHover(callback: (isHovering: boolean) => void): HSUIWindow;

}

/**
 * # HSUIAlert
 *
 * **A temporary on-screen notification**
 *
 * Displays a message that automatically fades out after a specified duration.
 * Without an explicit `.position()`, multiple alerts stack vertically and
 * stay centered as they appear and disappear. With `.position()`, the alert
 * appears at the given coordinates regardless of other alerts.
 *
 * ## Example
 *
 * ```javascript
 * hs.ui.alert("Task completed!")
 *     .font(HSFont.headline())
 *     .duration(5)
 *     .padding(30)
 *     .show();
 * ```
 */
declare class HSUIAlert {
    /**
     * Set the font for the alert text
     * @param font An HSFont object (e.g., `HSFont.headline()`)
     * @returns Self for chaining
     */
    font(font: HSFont): HSUIAlert;

    /**
     * Set how long the alert is displayed
     * @param seconds Duration in seconds (default: 5.0)
     * @returns Self for chaining
     */
    duration(seconds: number): HSUIAlert;

    /**
     * Set the padding around the alert text
     * @param points Padding in points (default: 20)
     * @returns Self for chaining
     */
    padding(points: number): HSUIAlert;

    /**
     * Set a custom position for the alert
     *
     * When a position is set, the alert is shown at those coordinates and will not
     * be stacked with other alerts. Coordinates are in points from the top-left of
     * the visible screen area (below the menu bar), with y increasing downward.
     * @param dict The alert's position
     * @returns Self for chaining
     */
    position(dict: {x: number, y: number}): HSUIAlert;

    /**
     * Show the alert
     * @returns Self for chaining (can store reference to close manually)
     */
    show(): HSUIAlert;

    /**
     * Close the alert immediately
     */
    close(): void;

}

/**
 * # HSUIDialog
 *
 * **A modal dialog with customizable buttons**
 *
 * Shows a blocking dialog with a message, optional informative text, and custom buttons.
 * Use the callback to respond to button presses.
 *
 * ## Example
 *
 * ```javascript
 * hs.ui.dialog("Save changes?")
 *     .informativeText("Your document has unsaved changes.")
 *     .buttons(["Save", "Don't Save", "Cancel"])
 *     .onButton((index) => {
 *         if (index === 0) {
 *             console.log("Saving...");
 *         } else if (index === 1) {
 *             console.log("Discarding changes...");
 *         }
 *     })
 *     .show();
 * ```
 */
declare class HSUIDialog {
    /**
     * Set additional informative text below the main message
     * @param text The informative text
     * @returns Self for chaining
     */
    informativeText(text: string): HSUIDialog;

    /**
     * Set custom button labels
     * @param labels Array of button labels (default: ["OK"])
     * @returns Self for chaining
     */
    buttons(labels: string[]): HSUIDialog;

    /**
     * Set the dialog style
     * @param style Style name (e.g., "informational", "warning", "critical")
     * @returns Self for chaining
     */
    style(style: string): HSUIDialog;

    /**
     * Set the callback for button presses
     * @param callback Function receiving the 0-based index of the button the user pressed
     * @returns Self for chaining
     */
    onButton(callback: (buttonIndex: number) => void): HSUIDialog;

    /**
     * Show the dialog
     * @remarks A showing dialog, and its callback, stay alive until it's closed, even if you don't keep a reference to it
     * @returns Self for chaining
     */
    show(): HSUIDialog;

    /**
     * Close the dialog programmatically
     */
    close(): void;

}

/**
 * # HSUIFilePicker
 *
 * **A file or directory selection dialog**
 *
 * Shows a standard macOS open panel for selecting files or directories. Supports
 * multiple selection, file type filtering, and more.
 *
 * ## Examples
 *
 * ### File Picker
 * ```javascript
 * hs.ui.filePicker()
 *     .message("Choose a file to open")
 *     .allowedFileTypes(["txt", "md", "js"])
 *     .onSelection((path) => {
 *         if (path) {
 *             console.log("Selected: " + path);
 *         } else {
 *             console.log("User cancelled");
 *         }
 *     })
 *     .show();
 * ```
 *
 * ### Directory Picker with Multiple Selection
 * ```javascript
 * hs.ui.filePicker()
 *     .message("Choose directories to backup")
 *     .canChooseFiles(false)
 *     .canChooseDirectories(true)
 *     .allowsMultipleSelection(true)
 *     .onSelection((paths) => {
 *         if (paths) {
 *             paths.forEach(p => console.log("Dir: " + p));
 *         }
 *     })
 *     .show();
 * ```
 */
declare class HSUIFilePicker {
    /**
     * Set the message displayed in the picker
     * @param text The message text
     * @returns Self for chaining
     */
    message(text: string): HSUIFilePicker;

    /**
     * Set the starting directory
     * @param path Path to directory (supports `~` for home)
     * @returns Self for chaining
     */
    defaultPath(path: string): HSUIFilePicker;

    /**
     * Set whether files can be selected
     * @param value true to allow file selection (default: true)
     * @returns Self for chaining
     */
    canChooseFiles(value: boolean): HSUIFilePicker;

    /**
     * Set whether directories can be selected
     * @param value true to allow directory selection (default: false)
     * @returns Self for chaining
     */
    canChooseDirectories(value: boolean): HSUIFilePicker;

    /**
     * Set whether multiple items can be selected
     * @param value true to allow multiple selection (default: false)
     * @returns Self for chaining
     */
    allowsMultipleSelection(value: boolean): HSUIFilePicker;

    /**
     * Restrict to specific file types
     * @param types Array of file extensions (e.g., ["txt", "md"])
     * @returns Self for chaining
     */
    allowedFileTypes(types: string[]): HSUIFilePicker;

    /**
     * Set whether to resolve symbolic links
     * @param value true to resolve aliases (default: true)
     * @returns Self for chaining
     */
    resolvesAliases(value: boolean): HSUIFilePicker;

    /**
     * Set the callback for file selection
     * @param callback Function receiving the selected path(s) or null if cancelled. Single selection receives a string; multiple selection receives an array of strings.
     * @returns Self for chaining
     */
    onSelection(callback: (paths: string | string[] | null) => void): HSUIFilePicker;

    /**
     * Show the file picker dialog
     */
    show(): void;

}

/**
 * # HSUITextPrompt
 *
 * **A modal dialog with text input**
 *
 * Shows a blocking dialog with a text input field. The callback receives both the
 * button index and the entered text.
 *
 * ## Example
 *
 * ```javascript
 * hs.ui.textPrompt("Enter your name")
 *     .informativeText("Please provide your full name")
 *     .defaultText("John Doe")
 *     .buttons(["OK", "Cancel"])
 *     .onButton((buttonIndex, text) => {
 *         if (buttonIndex === 0) {
 *             console.log("User entered: " + text);
 *         }
 *     })
 *     .show();
 * ```
 */
declare class HSUITextPrompt {
    /**
     * Set additional informative text below the main message
     * @param text The informative text
     * @returns Self for chaining
     */
    informativeText(text: string): HSUITextPrompt;

    /**
     * Set the default text in the input field
     * @param text Default text value
     * @returns Self for chaining
     */
    defaultText(text: string): HSUITextPrompt;

    /**
     * Set custom button labels
     * @param labels Array of button labels (default: ["OK", "Cancel"])
     * @returns Self for chaining
     */
    buttons(labels: string[]): HSUITextPrompt;

    /**
     * Set the callback for button presses
     * @param callback Function receiving the 0-based button index and the text the user entered
     * @returns Self for chaining
     */
    onButton(callback: (buttonIndex: number, inputText: string) => void): HSUITextPrompt;

    /**
     * Show the prompt dialog
     */
    show(): void;

}

/**
 * # hs.ui.webview
 *
 * **A web browser element for embedding in `hs.ui.window` layouts**
 *
 * Available on macOS 26.0 or later, `hs.ui.webview()` creates a web browser element backed
 * by a SwiftUI `WebView` and `WebPage`. Embed it in any `hs.ui.window` using
 * `.webview(element)` — it fills the available space and can sit alongside other elements in
 * stacks.
 *
 * Create the element first, configure it, then embed it into a window:
 *
 * ```javascript
 * const wv = hs.ui.webview()
 *     .toolbar(["back", "forward", "reload", "url"])
 *     .loadURL("https://apple.com")
 *
 * hs.ui.window({x: 100, y: 100, w: 1024, h: 768})
 *     .titled(true)
 *     .closable(true)
 *     .allowResize(true)
 *     .level("normal")
 *     .webview(wv)
 *     .show()
 * ```
 *
 * Because `wv` is a regular JavaScript object you can keep a reference and call navigation
 * methods on it at any time after the window is shown:
 *
 * ```javascript
 * wv.loadURL("https://google.com")
 * wv.goBack()
 * ```
 *
 * ## Custom Toolbar Example
 *
 * ```javascript
 * const wv = hs.ui.webview()
 *     .toolbar([
 *         "back", "forward", "reload", "url",
 *         {title: "Home", systemImage: "house", callback: () => wv.loadURL("https://apple.com")},
 *         {title: "Reload HS", callback: () => hs.reload()}
 *     ])
 *     .loadURL("https://apple.com")
 *
 * hs.ui.window({x: 100, y: 100, w: 1024, h: 768})
 *     .webview(wv)
 *     .show()
 * ```
 *
 * ## Full Example with Callbacks
 *
 * ```javascript
 * const wv = hs.ui.webview()
 *     .toolbar(["back", "forward", "reload", "url"])
 *     .inspectable(true)
 *     .onNavigate((url) => console.log("Navigated to: " + url))
 *     .onTitleChange((title) => console.log("Title: " + title))
 *     .onLoadChange((loading, url, title, progress) => {
 *         if (!loading) console.log("Page ready: " + url)
 *     })
 *     .loadURL("https://apple.com")
 *
 * hs.ui.window({x: 100, y: 100, w: 1024, h: 768})
 *     .webview(wv)
 *     .show()
 * ```
 *
 * ## Navigation Policy Example
 *
 * ```javascript
 * const wv = hs.ui.webview()
 *     .toolbar(["back", "forward", "reload", "url"])
 *     .onNavigationDecision((url) => {
 *         return !url.includes("evil.com")
 *     })
 *     .loadURL("https://apple.com")
 *
 * hs.ui.window({x: 100, y: 100, w: 1024, h: 768})
 *     .webview(wv)
 *     .show()
 * ```
 *
 * ## Page Messages Example
 *
 * The page can call back into your config with
 * `webkit.messageHandlers.<name>.postMessage(body)`, which returns a Promise that settles
 * with whatever your callback returns:
 *
 * ```javascript
 * const wv = hs.ui.webview()
 *     .onMessage("hs", (body) => {
 *         console.log("Page says: " + body.text)
 *         return "Thanks!"
 *     })
 *     .loadHTML(`<button onclick="send()">Send</button><script>
 *         async function send() {
 *             const reply = await webkit.messageHandlers.hs.postMessage({text: "hello"})
 *             document.body.append(reply)
 *         }
 *     </script>`)
 *
 * hs.ui.window({x: 100, y: 100, w: 400, h: 300}).webview(wv).show()
 * ```
 *
 * ## JavaScript Evaluation Example
 *
 * ```javascript
 * const wv = hs.ui.webview().loadURL("https://apple.com")
 * hs.ui.window({x: 100, y: 100, w: 1024, h: 768}).webview(wv).show()
 *
 * // Fire and forget
 * wv.execJS("document.body.style.backgroundColor = 'lightyellow'")
 *
 * // With result (the script must `return` its value)
 * wv.evalJSResult("return document.title", (result, error) => {
 *     if (error) { console.log("Error: " + error) }
 *     else { console.log("Title: " + result) }
 * })
 * ```
 */
declare class UIWebView {
    /**
     * Load a URL in the web view
     * @param urlString The URL to load (e.g. "https://apple.com")
     * @returns Self for chaining
     */
    loadURL(urlString: string): UIWebView;

    /**
     * Load an HTML string directly into the web view
     * @param html The HTML content to display
     * @returns Self for chaining
     */
    loadHTML(html: string): UIWebView;

    /**
     * Navigate back in the browser history
     * @returns Self for chaining
     */
    goBack(): UIWebView;

    /**
     * Navigate forward in the browser history
     * @returns Self for chaining
     */
    goForward(): UIWebView;

    /**
     * Reload the current page
     * @returns Self for chaining
     */
    reload(): UIWebView;

    /**
     * Stop loading the current page
     * @returns Self for chaining
     */
    stopLoading(): UIWebView;

    /**
     * Set a custom User-Agent string for HTTP requests
     * @param ua The User-Agent string
     * @returns Self for chaining
     */
    userAgent(ua: string): UIWebView;

    /**
     * Enable or disable the Safari Web Inspector for this web view
     *
     * When enabled, the web view appears in Safari → Develop menu.
     * @param value Pass `true` to enable the Web Inspector
     * @returns Self for chaining
     */
    inspectable(value: boolean): UIWebView;

    /**
     * Configure the toolbar with a list of standard and custom items
     *
     * The toolbar renders above the web view. Each element of the array is either a string
     * naming a standard control or a dictionary describing a custom button.
     * An empty array (or omitting this call) hides the toolbar.
     *
     * Standard string items: `"back"`, `"forward"`, `"reload"`, `"url"`, `"spacer"`.
     *
     * Custom button dictionaries accept:
     * - `title` (string, optional) — button label
     * - `systemImage` (string, optional) — SF Symbol name (e.g. `"house"`)
     * - `callback` (function, required) — called when the button is clicked
     * @remarks The toolbar will not be shown if the web view is in a borderless window
     * @param items Toolbar items in display order
     * @returns Self for chaining
     */
    toolbar(items: Array<string | {title?: string, systemImage?: string, callback: () => void}>): UIWebView;

    /**
     * Enable or disable the macOS back/forward trackpad swipe gestures
     *
     * Gestures are enabled by default. Pass `false` to disable them.
     * @param enabled Pass `false` to disable back/forward swipe gestures
     * @returns Self for chaining
     */
    backForwardGestures(enabled: boolean): UIWebView;

    /**
     * Enable or disable the trackpad pinch-to-zoom magnification gesture
     *
     * The gesture is enabled by default. Pass `false` to disable it.
     * @param enabled Pass `false` to disable pinch-to-zoom
     * @returns Self for chaining
     */
    magnificationGestures(enabled: boolean): UIWebView;

    /**
     * Enable or disable link preview popovers shown on force-click
     *
     * Link previews are enabled by default. Pass `false` to disable them.
     * @param enabled Pass `false` to disable link previews
     * @returns Self for chaining
     */
    linkPreviews(enabled: boolean): UIWebView;

    /**
     * Control whether the web page background is visible
     *
     * Pass `false` to make the web view background transparent. Enabled (visible) by default.
     * @param visible Pass `false` to hide the web content background
     * @returns Self for chaining
     */
    contentBackground(visible: boolean): UIWebView;

    /**
     * Register a callback that fires when loading state or progress changes
     *
     * Called whenever `isLoading`, `url`, `title`, or `estimatedProgress` changes.
     * @remarks If you register a callback here, it is no longer possible to automatically release the webview via JS garbage collection. You will need to manually call `.destroy()` and also cause this callback to trigger
     * @param callback Called with current loading state
     * @returns Self for chaining
     */
    onLoadChange(callback: (isLoading: boolean, url: string | null, title: string, progress: number) => void): UIWebView;

    /**
     * Register a callback that fires when navigation to a new page completes
     * @remarks If you register a callback here, it is no longer possible to automatically release the webview via JS garbage collection. You will need to manually call `.destroy()` and also cause this callback to trigger
     * @param callback Called with the final URL
     * @returns Self for chaining
     */
    onNavigate(callback: (url: string) => void): UIWebView;

    /**
     * Register a callback that fires when the page title changes
     * @remarks If you register a callback here, it is no longer possible to automatically release the webview via JS garbage collection. You will need to manually call `.destroy()` and also cause this callback to trigger
     * @param callback Called with the new title
     * @returns Self for chaining
     */
    onTitleChange(callback: (title: string) => void): UIWebView;

    /**
     * Register a callback that controls whether navigation is allowed
     *
     * Called before each navigation. Return `true` to allow or `false` to block.
     * @param callback Return `true` to allow, `false` to block
     * @returns Self for chaining
     */
    onNavigationDecision(callback: (url: string) => boolean): UIWebView;

    /**
     * Let the page send messages to a callback
     *
     * Adds `webkit.messageHandlers.<name>` to the page, for this and every later page the web
     * view loads. When the page calls `webkit.messageHandlers.<name>.postMessage(body)`, the
     * callback is called with `body`, and the Promise `postMessage()` returns settles with the
     * callback's result:
     * - a plain value resolves it with that value
     * - a Promise resolves or rejects it once that Promise settles
     * - a thrown error rejects it with the error's message
     *
     * The body and the result can be strings, numbers, booleans, `null`, dates, and arrays and
     * plain objects of those. Calling this again with the same name replaces the callback.
     * @remarks Any page loaded in the web view can send these messages, so treat them as untrusted input
     * @param name The handler name the page uses, as in `webkit.messageHandlers.<name>`
     * @param callback Called with each message the page sends. Its result is the reply
     * @returns Self for chaining
     */
    onMessage(name: string, callback: (body: any) => any): UIWebView;

    /**
     * Stop the page from sending messages with a name registered by `onMessage()`
     *
     * Removes `webkit.messageHandlers.<name>` from the page.
     * @param name The handler name passed to `onMessage()`
     * @returns Self for chaining
     */
    removeMessageHandler(name: string): UIWebView;

    /**
     * Execute JavaScript in the web page without capturing the result
     *
     * The script runs as the body of an async function, so it can use `await`.
     * @param script The JavaScript function body to execute
     * @returns Self for chaining
     */
    execJS(script: string): UIWebView;

    /**
     * Execute JavaScript in the web page and deliver the result to a callback
     *
     * The script is not evaluated as an expression: it runs as the body of an async
     * function, and the result is the value it returns. Use `return` to send a value
     * back — a script without one, such as `"document.title"`, gives a result of `null`.
     * Because the function is async, the script can use `await`, and if it returns a
     * Promise the callback gets the value the Promise resolves to.
     *
     * The result is copied out of the page, so it must be a number, string, boolean,
     * array, plain object, `null` or `undefined` (which arrives as `null`). Anything else,
     * such as a DOM element or a function, is delivered as an error.
     *
     * If the script throws, or returns a Promise that rejects, the error is the page's own
     * message for it, such as `"Error: boom"` or `"SyntaxError: Unexpected token '}'"`.
     * @param script The JavaScript function body to run, which should `return` the result
     * @param callback Called with the result or an error message
     * @returns Self for chaining
     */
    evalJSResult(script: string, callback: (result: any, error: string | null) => void): UIWebView;

    /**
     * The URL of the current page, or `null` if no page is loaded
     */
    readonly url: string | null;

    /**
     * The title of the current page
     */
    readonly title: string;

    /**
     * Whether the web view is currently loading a page
     */
    readonly isLoading: boolean;

    /**
     * The estimated loading progress from 0.0 to 1.0
     */
    readonly estimatedProgress: number;

    /**
     * Whether the web view can navigate back in history
     */
    readonly canGoBack: boolean;

    /**
     * Whether the web view can navigate forward in history
     */
    readonly canGoForward: boolean;

}

/**
 * Handle URL events received by Hammerspoon 2.
 *
 * The module responds to `hammerspoon2://` URLs and, when Hammerspoon 2 is
 * configured as the system default handler, also to `http://`, `https://`,
 * and `mailto:` URLs.
 *
 * ## Responding to custom hammerspoon2:// events
 *
 * URLs take the form `hammerspoon2://eventName?key=value&key2=value2`.
 * The host component (`eventName`) selects the registered callback.
 *
 * ```js
 * hs.urlevent.bind("myEvent", (eventName, params, pid, url) => {
 *     console.log("param foo = " + params["foo"])
 * })
 *
 * // Remove a binding
 * hs.urlevent.bind("myEvent", null)
 * ```
 *
 * ## Intercepting http / https / mailto URLs
 *
 * Set `hs.urlevent.httpCallback` (or `mailtoCallback`) to a function.
 * You must also set Hammerspoon 2 as the system default handler for the
 * relevant scheme — see `setDefaultHandler(_:_:)`.
 *
 * ```js
 * hs.urlevent.httpCallback = (scheme, host, params, fullURL, pid) => {
 *     // Forward to a real browser rather than swallowing the link
 *     hs.urlevent.openURLWithBundle(fullURL, "com.apple.safari")
 * }
 * ```
 *
 * ## Querying and changing default handlers
 *
 * ```js
 * const current = hs.urlevent.getDefaultHandler("https")
 * console.log("Current HTTPS handler: " + current)
 *
 * const all = hs.urlevent.getAllHandlersForScheme("https")
 * console.log("Available: " + all.join(", "))
 *
 * hs.urlevent.setDefaultHandler("https", "com.apple.safari")
 * ```
 */
declare namespace hs.urlevent {
    /**
     * Register or remove a callback for a named `hammerspoon2://` URL event.
     *
     * The URL format is `hammerspoon2://eventName?key=value`. The host
     * component (`eventName`) selects the callback to invoke.
     * @param eventName The URL host component identifying the event.
     * @param callback A function receiving `(eventName, params, senderPID, fullURL)`, or `null` to remove any existing binding.
     */
    function bind(eventName: string, callback: ((eventName: string, params: Record<string, string>, senderPID: number, fullURL: string) => void) | null): void;

    /**
     * Open a URL using the system default application for its scheme.
     * @param urlString The URL to open.
     * @returns `true` if the URL was successfully dispatched.
     */
    function openURL(urlString: string): boolean;

    /**
     * Open a URL with a specific application identified by bundle ID.
     * @param urlString The URL to open.
     * @param bundleID Bundle identifier of the application to use.
     * @returns `true` if the URL was dispatched to the application.
     */
    function openURLWithBundle(urlString: string, bundleID: string): boolean;

    /**
     * Returns the bundle identifier of the default application for a URL scheme.
     * @param scheme The scheme to query, without `://` (e.g. `"https"`, `"mailto"`).
     * @returns The bundle identifier string, or `null` if none is registered.
     */
    function getDefaultHandler(scheme: string): string | null;

    /**
     * Returns all bundle identifiers capable of handling a URL scheme.
     * @param scheme The scheme to query, without `://` (e.g. `"https"`, `"mailto"`).
     * @returns An array of bundle identifier strings.
     */
    function getAllHandlersForScheme(scheme: string): string[];

    /**
     * Set the default application for a URL scheme.
     *
     * macOS may display a confirmation dialog for sensitive schemes such as
     * `http` and `https`. For custom schemes (`hammerspoon2`) no dialog is shown.
     * @param scheme The scheme to configure, without `://` (e.g. `"https"`, `"mailto"`).
     * @param bundleID Bundle identifier of the application to set as default.
     * @returns `true` if the change was accepted by the system.
     */
    function setDefaultHandler(scheme: string, bundleID: string): boolean;

    /**
     * Callback invoked when Hammerspoon 2 receives an `http://` or `https://` URL.
     *
     * Fires only when Hammerspoon 2 is the system default handler for `http`/`https`.
     * Assign `null` to remove the callback.
     */
    let httpCallback: ((scheme: string, host: string, params: Record<string, string>, fullURL: string, senderPID: number) => void) | null;

    /**
     * Callback invoked when Hammerspoon 2 receives a `mailto:` URL.
     *
     * Fires only when Hammerspoon 2 is the system default handler for `mailto`.
     * Assign `null` to remove the callback.
     */
    let mailtoCallback: ((scheme: string, host: string, params: Record<string, string>, fullURL: string, senderPID: number) => void) | null;

}

/**
 * Module for monitoring USB device connections and disconnections
 */
declare namespace hs.usb {
    /**
     * Returns all currently attached USB devices.
     * @returns The attached USB devices
     */
    function attachedDevices(): HSUSBDevice[];

    /**
     * Register a listener for USB device connection and disconnection events.
     * @param event The event to listen for
     * @param listener Called when a matching device event occurs
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSUSBEvent, listener: (device: HSUSBDevice) => void): void;

    /**
     * Remove a previously registered USB device event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSUSBEvent, listener: (device: HSUSBDevice) => void): void;

    /**
     * Register a listener that fires at most once for a USB device event.
     * @param event The event to listen for
     * @param listener Called the next time a matching device event occurs, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSUSBEvent, listener: (device: HSUSBDevice) => void): void;

}

/**
 * An attached USB device
 */
interface HSUSBDevice {
    /** The device's product name, or `""` if it doesn't have one */
    productName: string;
    /** The device's manufacturer, or `""` if it doesn't have one */
    vendorName: string;
    /** The USB product ID */
    productID: number;
    /** The USB vendor ID */
    vendorID: number;
    /** The device's serial number, if it has one */
    serialNumber?: string;
    /** Where the device is attached, if known */
    locationID?: number;
}

/**
 * An event name for `hs.usb.on()`, `hs.usb.off()` and `hs.usb.once()`
 *
 * - `"added"`: A USB device was connected
 * - `"removed"`: A USB device was disconnected
 */
type HSUSBEvent = "added" | "removed";

/**
 * Module for storing small amounts of data that persists across Hammerspoon restarts.
 *
 * Values are stored in a dedicated `UserDefaults` suite named "hs.userdefaults", kept
 * separate from the app's own preferences so it doesn't get confused with Hammerspoon's
 * own configuration when inspected with tools like the `defaults` command line utility.
 *
 * JavaScript ↔ storage type mapping:
 * - JavaScript strings, numbers, booleans, arrays and objects round-trip directly
 * - JavaScript `Date` objects round-trip directly (no special API required)
 * - JavaScript `null`/`undefined` are not storable values; use `clear()` to remove a key
 *
 * Because the suite is just a standard macOS preferences domain, it can also be inspected
 * and manipulated from the command line with the `defaults` tool:
 * ```sh
 * # Read every value stored by hs.userdefaults
 * defaults read hs.userdefaults
 *
 * # Read a single key
 * defaults read hs.userdefaults someKey
 *
 * # Write a value from the command line
 * defaults write hs.userdefaults someKey "some value"
 *
 * # Delete a key
 * defaults delete hs.userdefaults someKey
 * ```
 */
declare namespace hs.userdefaults {
    /**
     * Store a value under the given key. The value persists across Hammerspoon restarts.
     *
     * Values must be storable as a property list: strings, numbers, booleans, Dates,
     * arrays, or objects (which may themselves nest any of those types).
     * @remarks Passing a native object from another `hs.*` module (e.g. a timer or hotkey)
     * @param key The name of the setting
     * @param value A string, number, boolean, Date, array, or object to store
     */
    function set(key: string, value: any): void;

    /**
     * Retrieve a previously stored value.
     * @param key The name of the setting
     * @returns The stored value, or null if nothing is stored under that key
     */
    function get(key: string): any;

    /**
     * Delete a previously stored value.
     * @param key The name of the setting to remove
     * @returns true if a value existed and was removed, false if the key was not set
     */
    function clear(key: string): boolean;

    /**
     * Get the names of all currently stored settings.
     * @returns An array of setting names
     */
    function getKeys(): string[];

    /**
     * Watch a key for changes.
     * @param key The name of the setting to watch
     * @param listener Called with the new value whenever this key changes
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(key: string, listener: (newValue: any) => void): void;

    /**
     * Remove a previously registered watcher.
     * @param key The name of the setting originally passed to `on`
     * @param listener The function originally passed to `on`
     */
    function off(key: string, listener: (newValue: any) => void): void;

    /**
     * Register a listener that fires at most once for changes to a key.
     * @param key The name of the setting to watch
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(key: string, listener: (newValue: any) => void): void;

}

/**
 * Listen for spoken commands.
 *
 * Create a listener with the phrases it should recognise, give it a callback and start it. When
 * the user says one of the phrases, the callback is called with the phrase that was recognised.
 * Recognition is limited to the listener's commands, so short phrases are recognised quickly and
 * reliably, and nothing else that is said is reported.
 *
 * Speech is recognised on this Mac by macOS's speech recognition service, using the default input
 * device. The first time a listener starts, macOS may download speech recognition assets for the
 * user's language, and may ask for permission to use the microphone.
 *
 * ## Quick start
 *
 * ```js
 * const listener = hs.voicecontrol.create(["open terminal", "what time is it"])
 * listener.setCallback(command => {
 *     if (command === "open terminal") hs.application.launchOrFocus("com.apple.Terminal")
 *     if (command === "what time is it") hs.speech.speak(new Date().toLocaleTimeString())
 * })
 * listener.start()
 * ```
 */
declare namespace hs.voicecontrol {
    /**
     * Creates a listener for spoken commands. Call `setCallback()` and `start()` on it to begin
     * recognising them.
     * @remarks A started listener, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @param commands The phrases to listen for. They can also be set later with the listener's `commands` property
     * @returns A new listener, or `null` if macOS's speech recognition isn't available
     */
    function create(commands?: string[]): HSVoiceListener | null;

}

/**
 * A listener for spoken commands. Create one with `hs.voicecontrol.create()`.
 *
 * While it's listening, saying one of its `commands` calls its callback with that command. Its
 * properties can be changed while it's listening, and take effect straight away.
 */
declare class HSVoiceListener {
    /**
     * Sets the function called when one of the listener's commands is recognised.
     * @param fn Called with the command that was recognised, exactly as it appears in `commands`, and this listener
     * @returns self, for chaining
     */
    setCallback(fn: (command: string, listener: HSVoiceListener) => void): HSVoiceListener;

    /**
     * Starts listening for commands.
     * @remarks A started listener, and its callback, stay alive until it's stopped, even if you don't keep a reference to it
     * @returns self, for chaining
     */
    start(): HSVoiceListener;

    /**
     * Stops listening for commands.
     * @returns self, for chaining
     */
    stop(): HSVoiceListener;

    /**
     * A unique identifier for this listener.
     */
    readonly identifier: string;

    /**
     * The phrases this listener recognises. Values that aren't strings or numbers, and
     * empty strings, are ignored.
     */
    commands: string[];

    /**
     * Whether the listener only recognises commands while Hammerspoon 2 is the frontmost app.
     * Defaults to `false`.
     */
    foregroundOnly: boolean;

    /**
     * Whether other apps' speech recognizers are blocked while this listener is listening.
     * Defaults to `false`.
     */
    blocksOtherRecognizers: boolean;

    /**
     * Whether the listener is listening for commands.
     */
    readonly isListening: boolean;

}

/**
 * Control and query Wi-Fi interfaces, scan for networks, and watch for Wi-Fi events.
 *
 * Built on CoreWLAN. Fields that reveal network identity — `ssid`, `bssid`, `countryCode`,
 * and BSSIDs inside scan results — are only populated once Location Services is enabled and
 * the user has authorized this app; call `hs.permissions.requestLocation()` first (the same
 * gate `hs.location` uses). Without authorization these fields are `null`/omitted, not errors.
 *
 * ## Watching for Wi-Fi events
 *
 * ```js
 * hs.wifi.on('ssidChange', info => console.log("SSID changed on " + info.interface))
 * ```
 */
declare namespace hs.wifi {
    /**
     * Returns the names of all Wi-Fi interfaces attached to the system (e.g. `["en0"]`).
     * @returns an array of interface name strings
     */
    function interfaces(): string[];

    /**
     * Returns detailed information about a Wi-Fi interface.
     *
     * This is safe to call frequently. The interface's cached scan results and its configuration are
     * available from `cachedScanResults()` and `configuration()`, which are kept separate because
     * fetching them can leak memory inside macOS.
     *
     * `active` reports whether the interface is in use, and does not need Location Services
     * authorization, so it's a way to check that Wi-Fi is connected without that permission.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns The interface's details, or null if the interface doesn't exist. `ssid`/`bssid`/`countryCode`/`wlanChannel` may be absent without Location Services authorization
     */
    function interfaceDetails(interface?: string | null): {
        /** The interface's name */
        interface?: string;
        /** Whether the interface is in use */
        active: boolean;
        /** Whether the interface is powered on */
        power: boolean;
        /** The name of the network it's on */
        ssid?: string;
        /** The MAC address of the access point it's using */
        bssid?: string;
        /** The security of the network it's on */
        security: string;
        /** e.g. `"Station"` */
        interfaceMode: string;
        /** e.g. `"AX"` for 802.11ax */
        activePHYMode: string;
        /** Signal strength in dBm */
        rssi: number;
        /** Noise in dBm */
        noise: number;
        /** The transmit rate, in Mbps */
        transmitRate: number;
        /** The transmit power, in mW */
        transmitPower: number;
        /** The country code the interface is using */
        countryCode?: string;
        /** The interface's MAC address */
        hardwareAddress?: string;
        /** The channel it's on */
        wlanChannel?: HSWifiChannel;
        /** The channels the interface supports */
        supportedChannels: HSWifiChannel[];
    } | null;

    /**
     * Returns the networks an interface found in its most recent scan, without starting a new scan.
     *
     * Avoid calling this frequently: it has been seen to leak memory each time macOS refreshes the
     * scan cache, so polling it in a long-running configuration can grow Hammerspoon's memory use. Use
     * `scanNetworks()` for a fresh scan, or `on('scanCacheUpdated', ...)` to learn when the cache changes.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns The networks, or null if the interface doesn't exist
     */
    function cachedScanResults(interface?: string | null): HSWifiNetwork[] | null;

    /**
     * Returns an interface's configuration: its remembered network profiles and administrator settings.
     *
     * Avoid calling this frequently: macOS leaks memory on every call, so polling this function in a
     * long-running configuration grows Hammerspoon's memory use.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns The interface's configuration, or null if the interface doesn't exist
     */
    function configuration(interface?: string | null): {
        /** Whether networks the interface joins are remembered */
        rememberJoinedNetworks: boolean;
        /** Whether changing networks needs an administrator */
        requireAdministratorForAssociation: boolean;
        /** Whether creating an ad-hoc network needs an administrator */
        requireAdministratorForIBSSMode: boolean;
        /** Whether turning Wi-Fi on or off needs an administrator */
        requireAdministratorForPower: boolean;
        /** The remembered networks. Their `ssid` may be absent without Location Services authorization */
        networkProfiles: {ssid?: string, security: string}[];
    } | null;

    /**
     * Returns the SSID of the network currently joined on an interface.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns the SSID string, or null if not joined to a network (or Location Services is not authorized)
     */
    function currentNetwork(interface?: string | null): string | null;

    /**
     * Turns a Wi-Fi interface on or off.
     * @param state true to power the interface on, false to power it off
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns true if the power state was changed successfully, false if the interface doesn't exist or the change failed (see the Console for the reason)
     */
    function setPower(state: boolean, interface?: string | null): boolean;

    /**
     * Disconnects an interface from its current network.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     */
    function disassociate(interface?: string | null): void;

    /**
     * Scans for a network by SSID and joins it. Enterprise networks are not supported.
     *
     * This can take several seconds; it runs off the main thread so it does not block the app.
     * @param ssid the SSID of the network to join
     * @param passphrase the network passphrase; required for WEP/WPA/WPA2/WPA3 Personal networks
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns A Promise that resolves `true` if joined successfully, `false` if no network with that SSID was found, or rejects if the interface doesn't exist or the association attempt fails
     */
    function associate(ssid: string, passphrase?: string | null, interface?: string | null): Promise<boolean>;

    /**
     * Scans for visible Wi-Fi networks.
     *
     * This can take a few seconds; it runs off the main thread so it does not block the app.
     * @param interface the interface name as returned by `interfaces()`; omit for the system's default Wi-Fi interface
     * @returns A Promise that resolves to the networks found, or rejects if the interface doesn't exist or the scan fails
     */
    function scanNetworks(interface?: string | null): Promise<HSWifiNetwork[]>;

    /**
     * Register a listener for a Wi-Fi interface event.
     * Info keys by event:
     *  - `"ssidChange"`, `"bssidChange"`, `"countryCodeChange"`, `"linkChange"`, `"modeChange"`, `"powerChange"`, `"scanCacheUpdated"`: `interface: string`
     *  - `"linkQualityChange"`: `interface: string`, `rssi: number`, `transmitRate: number`
     * @param event The event to listen for
     * @param listener Called with an info object describing the event; see the keys listed above
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSWifiEvent, listener: (info: {interface: string, rssi?: number, transmitRate?: number}) => void): void;

    /**
     * Remove a previously registered Wi-Fi event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSWifiEvent, listener: (info: {interface: string, rssi?: number, transmitRate?: number}) => void): void;

    /**
     * Register a listener that fires at most once for a Wi-Fi interface event.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSWifiEvent, listener: (info: {interface: string, rssi?: number, transmitRate?: number}) => void): void;

}

/**
 * A Wi-Fi channel
 */
interface HSWifiChannel {
    /** The channel's band */
    band: "2GHz" | "5GHz" | "6GHz" | "unknown";
    /** The channel number */
    number: number;
    /** The channel's width */
    width: "20MHz" | "40MHz" | "80MHz" | "160MHz" | "unknown";
}

/**
 * A Wi-Fi network found by a scan
 */
interface HSWifiNetwork {
    /** The network's name. Absent for a hidden network */
    ssid?: string;
    /** The access point's MAC address. Absent without Location Services authorization */
    bssid?: string;
    /** Signal strength in dBm */
    rssi: number;
    /** Noise in dBm */
    noise: number;
    /** Whether it's an ad-hoc (IBSS) network */
    ibss: boolean;
    /** The network's country code. Absent without Location Services authorization */
    countryCode?: string;
    /** The beacon interval, in milliseconds */
    beaconInterval: number;
    /** The kinds of security the network supports */
    security: string[];
    /** The PHY modes the network supports, e.g. `"AX"` for 802.11ax */
    phyModes: string[];
    /** The network's channel */
    wlanChannel: HSWifiChannel;
    /** The raw beacon/probe-response data, as byte values (0-255) rather than a string, since it can contain sequences that are unsafe to render as text */
    informationElementData: number[];
}

/**
 * An event name for `hs.wifi.on()`, `hs.wifi.off()` and `hs.wifi.once()`
 *
 * - `"powerChange"`: The interface was turned on or off
 * - `"ssidChange"`: The interface joined or left a network
 * - `"bssidChange"`: The interface moved to a different access point
 * - `"countryCodeChange"`: The interface's country code changed
 * - `"linkChange"`: The interface's link went up or down
 * - `"linkQualityChange"`: The link's signal strength or transmit rate changed
 * - `"modeChange"`: The interface's operating mode changed, e.g. to or from an ad-hoc (IBSS) network
 * - `"scanCacheUpdated"`: The interface's cached scan results were updated
 */
type HSWifiEvent = "powerChange" | "ssidChange" | "bssidChange" | "countryCodeChange" | "linkChange" | "linkQualityChange" | "modeChange" | "scanCacheUpdated";

/**
 * Module for interacting with windows
 */
declare namespace hs.window {
    /**
     * Get the currently focused window
     *
     * This is the window with keyboard focus, which isn't always a window of `hs.application.frontmost()`:
     * panels that take focus without activating their app (such as Spotlight's search panel) are returned too.
     * @returns The focused window, or nil if none
     */
    function focusedWindow(): HSWindow | null;

    /**
     * Get the frontmost window
     *
     * This is the focused window or, if no window has focus (for example when the desktop is clicked, or the
     * active application has no windows open), the window in front of all the others, from `orderedWindows()`.
     * @returns The frontmost window, or nil if there are no windows
     */
    function frontmostWindow(): HSWindow | null;

    /**
     * Get the window with the given ID
     *
     * Like `allWindows()`, this can find minimized windows, windows of hidden applications, and
     * windows in native fullscreen and on other Spaces, with the same limitation. A window
     * Hammerspoon isn't already watching is looked for in the application that owns it.
     * @param id The window's ID (see the `id` property on `hs.window` objects)
     * @returns The window, or null if there is no window with that ID
     */
    function forID(id: number): HSWindow | null;

    /**
     * Get all windows from all applications
     *
     * Hammerspoon watches every application's windows from the moment `hs.window`, or anything
     * else that needs windows, is first used, so this returns straight away, without waiting for
     * applications to answer.
     *
     * This includes windows in native fullscreen and on other Spaces, with one limitation: macOS
     * only reveals a window on a Space that isn't visible if its app has already handed that
     * window to an accessibility client. Every window created while Hammerspoon is watching is
     * included, as are each app's main and focused windows. A window that was already on
     * another Space when Hammerspoon started watching, and that no accessibility client has
     * looked at, is missing until its Space is next visible.
     *
     * An app that's too busy to answer (e.g. one whose main thread is stuck on some work) keeps
     * the windows it had when it last answered, leaving out any that have since closed; a window
     * it opened in the meantime appears once it answers again.
     * @returns An array of all windows
     */
    function allWindows(): HSWindow[];

    /**
     * Get all visible (not minimized) windows
     * @returns An array of visible windows
     */
    function visibleWindows(): HSWindow[];

    /**
     * Get windows for a specific application
     *
     * Like `allWindows()`, this includes windows in native fullscreen and on other Spaces, with the
     * same limitation.
     * @param app An HSApplication object
     * @returns An array of windows for that application, or an empty array if `app` is null
     */
    function windowsForApp(app: HSApplication | null): HSWindow[];

    /**
     * Get all windows on a specific screen
     * @param screenIndex The screen index (0 for main screen)
     * @returns An array of windows on that screen
     */
    function windowsOnScreen(screenIndex: number): HSWindow[];

    /**
     * Get the window at a specific screen position
     * @param point An HSPoint containing the coordinates
     * @returns The topmost window at that position, or nil if none
     */
    function windowAtPoint(point: HSPoint): HSWindow | null;

    /**
     * Get the windows on screen, ordered front to back
     *
     * The order is the WindowServer's stacking order across all displays, so the first window is
     * the one in front of all the others, whichever application owns it. Only windows on the
     * currently visible Space(s) are included: minimized windows, windows of hidden applications
     * and windows on other Spaces have no place in the stacking order, so use `allWindows()` for those.
     * @returns An array of windows in z-order, frontmost first
     */
    function orderedWindows(): HSWindow[];

    /**
     * Capture the current on-screen contents of the window with the given ID.
     *
     * Requires **Screen Recording** permission.
     * @param id The window's underlying ID (see the `id` property on `hs.window` objects).
     * @param keepTransparency Whether to preserve the window's alpha channel. If `false` (the default), transparent regions are filled with an opaque black background.
     * @returns Resolves with the captured image, or rejects if no window with that ID can be found, or the capture fails.
     */
    function snapshotForID(id: number, keepTransparency?: boolean): Promise<HSImage>;

    /**
     * The spaces the window with the given ID is on. This is the same as an `HSWindow`'s
     * `spaces`, for windows you only have the ID of, such as those from `HSSpace.windowIDs()`
     * (Hammerspoon can't make `HSWindow` objects for windows on other spaces).
     * @param id The window's ID
     * @returns An array of HSSpace objects, empty if there's no such window
     */
    function spacesForID(id: number): HSSpace[];

    /**
     * Find windows by title
     * Parameter title: The window title to search for. All windows with titles that include this string, will be matched
     * @param title The window title to search for. All windows with titles that include this string, will be matched
     * @returns An array of HSWindow objects with matching titles
     */
    function findByTitle(title: any): HSWindow[];

    /**
     * Get all windows for the current application
     * @returns An array of HSWindow objects
     */
    function currentWindows(): HSWindow[];

    /**
     * Move a window to left half of screen
     * Parameter win: An HSWindow object
     * @param win An HSWindow object
     * @returns True if the operation was successful, otherwise False
     */
    function moveToLeftHalf(win: any): boolean;

    /**
     * Move a window to right half of screen
     * Parameter win: An HSWindow object
     * @param win An HSWindow object
     * @returns True if the operation was successful, otherwise False
     */
    function moveToRightHalf(win: any): boolean;

    /**
     * Maximize a window
     * Parameter win: An HSWindow object
     * @param win An HSWindow object
     * @returns True if the operation was successful, otherwise false
     */
    function maximize(win: any): boolean;

    /**
     * A list of bundle identifiers to ignore when fetching a list of all windows
     */
    let allWindowsIgnore: string[];

    /**
     * How many seconds changes to a window's frame are animated over, when they don't give a
     * duration of their own. Defaults to `0.2`, like Hammerspoon 1. Set it to `0` to change frames
     * straight away.
     *
     * This applies to setting a window's `frame`, to `moveAndResize()` without a duration, and to
     * the layout functions such as `hs.window.moveToLeftHalf()`. Setting a window's `position` or
     * `size` is never animated. Windows are moved a step at a time through the Accessibility API,
     * so an application that's slow to respond, or that redraws slowly, animates less smoothly.
     */
    let animationDuration: number;

}

/**
 * Object representing a window. You should not instantiate these directly, but rather, use the methods in hs.window to create them for you.
 * Note that this type uses private macOS APIs
 */
declare class HSWindow {
    /**
     * Move and resize the window, reporting whether it succeeded
     *
     * The same as setting `frame`, except that the result tells you whether the window accepted
     * the change, and you can say how long to animate it for.
     *
     * An animated change carries on after this returns. Changing the window's frame again while it
     * animates takes over from wherever it has got to, and setting its `position` or `size`,
     * minimizing it or making it fullscreen moves it straight to the frame it was animating to first.
     * @param frame The window's new frame
     * @param duration How many seconds to animate the change over. Leave it out to use `hs.window.animationDuration`, or pass `0` to change the frame straight away
     * @returns true if the window was moved and resized (or, for an animated change, started moving), otherwise false
     */
    moveAndResize(frame: HSRect, duration?: number): boolean;

    /**
     * Move the window to another screen, keeping its place on the screen
     *
     * The window keeps its position relative to the usable area of the screen (`HSScreen.frame`),
     * so a window filling the left half of one screen fills the left half of the other. Its size
     * is scaled with the screen, unless `resize` is `false`, in which case it keeps its size and
     * its centre keeps its relative position instead.
     *
     * The window moves from the screen holding most of it (`screen`). Moving it to that same
     * screen leaves it where it is, unless `ensureInBounds` brings it on screen.
     * @param screen The screen to move the window to
     * @param options How to move the window
     * @returns true if the window was moved (or, for an animated move, started moving), otherwise false
     */
    moveToScreen(screen: HSScreen, options?: {
        /** `false` to keep the window's size, rather than scaling it with the screen. Defaults to `true` */
        resize?: boolean;
        /** `true` to shrink and move the window so that all of it is inside the screen's usable area. Defaults to `false` */
        ensureInBounds?: boolean;
        /** How many seconds to animate the move over. Defaults to `hs.window.animationDuration`; `0` moves it straight away */
        duration?: number;
    } | null): boolean;

    /**
     * Focus this window
     *
     * The window becomes its application's main window, and the application is brought to the front
     * with only this window raised. The application's other windows keep their place in the stacking order,
     * including those on other displays.
     *
     * The application finishes coming to the front after this returns, and some applications then bring
     * a different window forward, so this makes the window main again 0.3 seconds later. That is skipped
     * if another of the application's windows has been chosen in the meantime, or if `focus()` is called again.
     * @returns true if the window was made main and its application was brought to the front. The window may not be the focused window yet; check `hs.window.focusedWindow()` after a short delay if it matters.
     */
    focus(): boolean;

    /**
     * Make this window its application's main window
     *
     * This does not activate the application. If the application is already frontmost, the window comes to the front.
     * @returns true if successful
     */
    becomeMain(): boolean;

    /**
     * Minimize this window
     * @returns true if successful
     */
    minimize(): boolean;

    /**
     * Unminimize this window
     * @returns true if successful
     */
    unminimize(): boolean;

    /**
     * Raise this window to the front
     * @returns true if successful
     */
    raise(): boolean;

    /**
     * Toggle fullscreen mode
     * @returns true if successful
     */
    toggleFullscreen(): boolean;

    /**
     * Close this window
     * @returns true if successful
     */
    close(): boolean;

    /**
     * Center the window in a screen's usable area
     *
     * The window keeps its size. By default it is centered on the screen holding most of it (`screen`).
     * @param screen The screen to center the window on. Defaults to the window's own screen
     * @param options How to move the window
     * @returns true if the window was moved (or, for an animated move, started moving), otherwise false
     */
    centerOnScreen(screen?: HSScreen | null, options?: {
        /** `true` to shrink the window to fit inside the screen's usable area, if it is bigger. Defaults to `false` */
        ensureInBounds?: boolean;
        /** How many seconds to animate the move over. Defaults to `hs.window.animationDuration`; `0` moves it straight away */
        duration?: number;
    } | null): boolean;

    /**
     * The windows to the right of this one, nearest first
     *
     * Windows straight ahead are preferred to nearer windows off to the side.
     * @param options How to choose the windows
     * @returns The windows to the right of this one, nearest first
     */
    windowsToEast(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window to the right of this one
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowEast(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows to the left of this one, nearest first
     *
     * Windows straight ahead are preferred to nearer windows off to the side.
     * @param options How to choose the windows
     * @returns The windows to the left of this one, nearest first
     */
    windowsToWest(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window to the left of this one
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowWest(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows above this one, nearest first
     *
     * Windows straight ahead are preferred to nearer windows off to the side.
     * @param options How to choose the windows
     * @returns The windows above this one, nearest first
     */
    windowsToNorth(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window above this one
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowNorth(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows below this one, nearest first
     *
     * Windows straight ahead are preferred to nearer windows off to the side.
     * @param options How to choose the windows
     * @returns The windows below this one, nearest first
     */
    windowsToSouth(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window below this one
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowSouth(options?: {
        /** The windows to choose from, e.g. those allowed by a window filter. Defaults to every window on screen. Windows that aren't on screen are always ignored */
        windows?: HSWindow[];
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of this window */
        strict?: boolean;
    } | null): boolean;

    /**
     * Capture the current on-screen contents of this window as an image.
     *
     * Requires **Screen Recording** permission.
     * @param keepTransparency Whether to preserve the window's alpha channel. If `false` (the default), transparent regions are filled with an opaque black background.
     * @returns Resolves with the captured image, or rejects if the capture fails (e.g. permission denied, or the window could no longer be located).
     */
    snapshot(keepTransparency?: boolean): Promise<HSImage>;

    /**
     * Get the underlying AXElement
     * @returns The accessibility element for this window
     */
    axElement(): HSAXElement;

    /**
     * Returns a plain object describing this window, for JSON serialisation
     *
     * `JSON.stringify()` calls this automatically, so you rarely need to call it yourself.
     * @returns An object with the values of the window's properties of the same names, except `application`, which is the name of the window's application. Values that can't be read are `null`
     */
    toJSON(): {id: number, pid: number, title: string | null, application: string | null, frame: HSRect | null, isMinimized: boolean, isFullscreen: boolean, isStandard: boolean, role: string | null, subrole: string | null};

    /**
     * The window's title
     */
    readonly title: string | null;

    /**
     * The application that owns this window
     */
    readonly application: HSApplication | null;

    /**
     * The process ID of the application that owns this window
     */
    readonly pid: number;

    /**
     * The window's underlying ID.
     * A value of 0 or -1 likely means no window ID could be determined.
     */
    readonly id: number;

    /**
     * Whether the window is minimized
     */
    isMinimized: boolean;

    /**
     * Whether the window is visible (not minimized or hidden)
     */
    readonly isVisible: boolean;

    /**
     * Whether the window is focused
     */
    readonly isFocused: boolean;

    /**
     * Whether the window is fullscreen
     */
    isFullscreen: boolean;

    /**
     * Whether the window is an ordinary window (its subrole is `AXStandardWindow`), rather than
     * e.g. a dialog or a floating panel.
     *
     * macOS reports minimized windows, and every window of a hidden application, as `AXDialog`
     * (see `subrole`). While a window is minimized or hidden, this counts it as standard if it can
     * be minimized, which dialogs can't. A standard window that can't be minimized either, such as
     * TextEdit's Settings window, can't be told apart from a dialog while its application is hidden,
     * so this is `false` for it until it's shown again. This reads macOS each time and doesn't
     * remember what a window was while it was shown; `hs.windowfilter` does.
     */
    readonly isStandard: boolean;

    /**
     * The window's accessibility role, usually `"AXWindow"`, or null if it can't be read. GNU
     * Emacs's windows report `"AXTextField"`, but are given `"AXWindow"` here.
     */
    readonly role: string | null;

    /**
     * The window's accessibility subrole, which says what kind of window it is: e.g.
     * `"AXStandardWindow"` for an ordinary window, `"AXDialog"`, `"AXSystemDialog"` or
     * `"AXFloatingWindow"`. Null if the window has no subrole, or it can't be read.
     *
     * This is what macOS says right now, which for a minimized window, or any window of a hidden
     * application, is always `"AXDialog"`. `isStandard` allows for that, and so do the rules of
     * `hs.windowfilter`.
     */
    readonly subrole: string | null;

    /**
     * The window's position on screen, as an HSPoint
     *
     * While the window is animating to a new frame, this is the position it's animating to.
     * Setting it ends the animation first.
     */
    position: HSPoint | null;

    /**
     * The window's size, as an HSSize
     *
     * While the window is animating to a new frame, this is the size it's animating to.
     * Setting it ends the animation first.
     */
    size: HSSize | null;

    /**
     * The window's frame, as an HSRect
     *
     * Setting `frame`, `position` or `size` briefly turns off the owning application's
     * `AXEnhancedUserInterface`, and restores it afterwards. Some applications (Chromium and Electron
     * ones in particular) otherwise animate the change, or end up at the wrong size.
     *
     * Setting `frame` animates the window to its new frame over `hs.window.animationDuration`
     * seconds (`0.2` unless you change it, `0` for no animation). Use `moveAndResize()` to give a
     * duration for one change. While the window is animating, `frame` is the frame it's animating
     * to, not wherever it has got to.
     */
    frame: HSRect | null;

    /**
     * The screen that contains the largest portion of this window.
     */
    readonly screen: HSScreen | null;

    /**
     * The spaces this window is on. That's usually one, but windows set to appear on every
     * space are on all of them. Empty if Spaces are unavailable (see
     * `hs.screen.spacesAvailable()`).
     */
    readonly spaces: HSSpace[];

}

/**
 * # Window filters
 *
 * A window filter picks out some of the windows on your Mac with a set of rules, such as "visible
 * windows in the current Space, except Finder's". You can ask a filter for the windows it allows
 * right now, or listen for events about them: windows being created, focused, moved, minimized,
 * joining or leaving the filter, and so on.
 *
 * ```js
 * // Every visible window of every app, except a few utility apps
 * const wf = hs.windowfilter.defaultFilter
 *
 * // Only Safari and Mail's visible windows
 * const mailAndWeb = hs.windowfilter.create(["Safari", "Mail"])
 *
 * // Visible, non-fullscreen windows in the current Space; no windows at all from Finder, and
 * // only titled windows from Terminal
 * const custom = hs.windowfilter.create({
 *     override: { currentSpace: true, fullscreen: false },
 *     default: { visible: true },
 *     apps: { Finder: false, "com.apple.Terminal": { visible: true, allowTitles: 1 } },
 * })
 *
 * custom.on("windowFocused", (win, appName) => console.log(appName + ": " + win.title))
 * ```
 *
 * ## Rules
 *
 * A window must pass the `override` rule, if there is one. Then the rule for its application
 * decides, or the `default` rule if the application has none of its own. An application rule
 * replaces the default rule rather than adding to it.
 *
 * A rule is `true` (the application's visible windows), `false` (none of them), or an object of
 * conditions, all of which must hold:
 *
 * - `visible`: `true` for only visible windows (neither minimized nor hidden), `false` for only
 *   invisible ones
 * - `currentSpace`: `true` for only windows in a Space currently shown, `false` for only
 *   windows in other Spaces. Minimized and hidden windows count as being in every Space.
 * - `fullscreen`, `focused`, `hasTitlebar`: `true` to require the window to be fullscreen,
 *   focused, or to have a titlebar; `false` to require it not to be
 * - `activeApplication`: `true` for only windows of the active application, `false` for only
 *   other applications' windows
 * - `allowTitles`: a number, for windows whose titles are at least that many characters long
 *   (so `1` rejects untitled windows); or a string (an exact title), a RegExp, or an array of
 *   them, for windows whose titles match one
 * - `rejectTitles`: a string, RegExp, or array of them; windows whose titles match one are rejected
 * - `allowRegions`, `rejectRegions`: an `HSRect` (or `{x, y, w, h}`), or an array of them.
 *   A window is in a region if at least half of it is inside, or it covers at least half of the
 *   region.
 * - `allowScreens`, `rejectScreens`: an `HSScreen`, a screen's name or UUID, or an array of
 *   them, for the screen holding most of the window
 * - `allowRoles`: a window subrole (see `HSWindow.subrole`), an array of them, or `"*"` for any
 *   window. Defaults to `hs.windowfilter.allowedWindowRoles`, except in the override rule,
 *   which allows any subrole unless it says otherwise. macOS reports minimized windows, and
 *   every window of a hidden application, as `"AXDialog"`, so these rules see the subrole a
 *   window had when it was last shown instead. A window that has only been seen minimized or
 *   hidden counts as an `"AXStandardWindow"` if it can be minimized, as dialogs can't (see
 *   `HSWindow.isStandard`). One that can't be minimized, such as TextEdit's Settings window
 *   first seen while TextEdit is hidden, counts as an `"AXDialog"` until it's shown.
 *
 * Regions and screens only apply to visible windows. RegExps support the `i`, `m` and `s` flags.
 *
 * Hammerspoon's own windows (such as the Console) are included like any other application's.
 * An `hs.canvas` reports a subrole ending in `.Hammerspoon` (see
 * `HSCanvas.setAccessibilitySubrole`), which the default roles don't include, so only a rule
 * that allows its subrole sees it.
 *
 * ## Applications that turn Accessibility off
 *
 * Window filters see windows through the Accessibility API, which an application can turn off
 * for itself (Firefox does in kiosk mode). Such an application's windows never appear in any
 * filter. `hs.windowfilter.inaccessibleApplications()` lists them, and the module's
 * `inaccessibleApplication` event reports each one as it's found, so you can still offer them
 * some other way, e.g. by activating the application.
 */
declare namespace hs.windowfilter {
    /**
     * Creates a window filter
     * @param rules What the filter allows: omit it for a copy of `hs.windowfilter.defaultFilter` (including any changes you've made to it); an application's name or bundle ID, or an array of them, for those applications' visible windows; a function, called with each window, that returns `true` to allow it; or an object of rules:
     * @returns The new filter
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function create(rules?: {override?: boolean | object, default?: boolean | object, apps?: Record<string, boolean | object>, sortOrder?: "focusedLast" | "focused" | "createdLast" | "created"} | string | string[] | ((window: HSWindow) => boolean)): HSWindowFilter | null;

    /**
     * Focuses the nearest window to the right of the focused one, among those in
     * `hs.windowfilter.currentSpaceFilter`, only considering windows within 45° of that direction
     * @returns `true` if a window was focused
     */
    function focusEast(): boolean;

    /**
     * Focuses the nearest window to the left of the focused one, among those in
     * `hs.windowfilter.currentSpaceFilter`, only considering windows within 45° of that direction
     * @returns `true` if a window was focused
     */
    function focusWest(): boolean;

    /**
     * Focuses the nearest window above the focused one, among those in
     * `hs.windowfilter.currentSpaceFilter`, only considering windows within 45° of that direction
     * @returns `true` if a window was focused
     */
    function focusNorth(): boolean;

    /**
     * Focuses the nearest window below the focused one, among those in
     * `hs.windowfilter.currentSpaceFilter`, only considering windows within 45° of that direction
     * @returns `true` if a window was focused
     */
    function focusSouth(): boolean;

    /**
     * The running applications that have turned the Accessibility API off for themselves (e.g.
     * Firefox in kiosk mode), so no window filter can see their windows. Hammerspoon stops asking
     * such an application until it quits.
     *
     * While any filter or `inaccessibleApplication` listener is active, this is what Hammerspoon
     * has found so far, at no cost; otherwise, it asks every application. It's empty if
     * Hammerspoon hasn't been given Accessibility permission.
     * @returns The applications
     */
    function inaccessibleApplications(): HSApplication[];

    /**
     * Register a listener for window filter module events.
     *
     * `"inaccessibleApplication"` fires when an application is found to have turned the
     * Accessibility API off for itself (e.g. Firefox in kiosk mode), so no window filter can see its
     * windows. It fires once per launch of such an application, for applications found after the
     * listener is registered; `hs.windowfilter.inaccessibleApplications()` lists the ones already
     * known.
     * @param event The event to listen for
     * @param listener Called with the application
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function on(event: HSWindowFilterModuleEvent, listener: (app: HSApplication) => void): void;

    /**
     * Remove a previously registered window filter module event listener.
     * @param event The event the listener was registered for
     * @param listener The function originally passed to `on`
     */
    function off(event: HSWindowFilterModuleEvent, listener: (app: HSApplication) => void): void;

    /**
     * Register a listener that fires at most once, the next time a window filter module event happens. See `on()` for the events.
     * @param event The event to listen for
     * @param listener Called once, then automatically removed
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    function once(event: HSWindowFilterModuleEvent, listener: (app: HSApplication) => void): void;

    /**
     * The default window filter: the visible windows of every application, except some whose
     * windows are fleeting or not really windows (Spotlight, Notification Center, menu bar
     * utilities, and so on). It's shared by everything in your config, so change it with care,
     * before creating other filters from it.
     */
    const defaultFilter: HSWindowFilter;

    /**
     * A copy of `hs.windowfilter.defaultFilter` that only allows windows in the current Space. It's
     * made the first time you use it, from the default filter as it is then.
     */
    const currentSpaceFilter: HSWindowFilter;

    /**
     * The window subroles rules allow when they don't say which subroles they allow:
     * `AXStandardWindow`, `AXDialog` and `AXSystemDialog` to begin with. Changing it affects
     * every filter; to allow other subroles in one filter, give its rules `allowRoles`.
     */
    let allowedWindowRoles: string[];

}

/**
 * A window filter: a set of rules choosing some of the windows on the system.
 *
 * Get the windows it allows with `windows()`, or listen for windows being created, moved,
 * focused etc. with `on()`. Create one with `hs.windowfilter.create()`.
 *
 * ## Events
 *
 * Listeners are called with the window, its application's name, and the event's name. They're
 * only told about windows the filter allows, or has just stopped allowing (so they hear why it
 * stopped).
 *
 * - `windowCreated`, `windowDestroyed`. A destroyed window has gone, so only its `id` can still be
 *   read (and its application's name is passed to the listener).
 * - `windowMoved`: moved or resized, including going fullscreen
 * - `windowFullscreened`, `windowUnfullscreened`
 * - `windowMinimized`, `windowUnminimized`
 * - `windowHidden`, `windowUnhidden`: its application was hidden or unhidden
 * - `windowVisible`, `windowNotVisible`: it's visible when it's neither minimized nor hidden
 * - `windowInCurrentSpace`, `windowNotInCurrentSpace`: whether it's on a Space currently shown.
 *   Minimized and hidden windows count as being in every Space.
 * - `windowOnScreen`, `windowNotOnScreen`: whether it's actually on screen: visible, and in a
 *   Space currently shown
 * - `windowFocused`, `windowUnfocused`
 * - `windowTitleChanged`
 *
 * Five more events are about the filter's set of allowed windows:
 *
 * - `windowAllowed`: a window is now allowed. Emitted before any other event about it, e.g.
 *   before `windowCreated` for a new window.
 * - `windowRejected`: a window is no longer allowed, or was destroyed. Emitted after the events
 *   that caused it.
 * - `hasWindow`: the filter allows a window, having allowed none
 * - `hasNoWindows`: the filter allows no windows any more. The listener gets the last one.
 * - `windowsChanged`: the set of allowed windows changed. The listener gets one of the allowed
 *   windows, or `null` if there are none.
 *
 * Moves, resizes and title changes are reported once the window has stopped changing for a
 * moment, so dragging a window emits one `windowMoved`, not hundreds.
 */
declare class HSWindowFilter {
    /**
     * The windows this filter allows, sorted
     * @param sortOrder How to sort them: most or least recently focused first, or newest or oldest first. Defaults to the filter's `sortOrder`
     * @returns The windows
     */
    windows(sortOrder?: "focusedLast" | "focused" | "createdLast" | "created"): HSWindow[];

    /**
     * Whether this filter allows a window
     * @param window The window
     * @returns `true` if the window is allowed
     */
    isWindowAllowed(window: HSWindow | null): boolean;

    /**
     * Whether this filter could allow any of an application's windows: `false` if the
     * application is rejected outright
     * @param app The application's name or bundle ID
     * @returns `false` if none of the application's windows can be allowed
     */
    isAppAllowed(app: string): boolean;

    /**
     * Replaces all of this filter's rules
     * @param rules The rules, as for `hs.windowfilter.create()`
     * @returns This filter
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    setRules(rules: object): HSWindowFilter | null;

    /**
     * Sets the rule for one application's windows, which replaces the default rule for them
     * @param app The application's name or bundle ID
     * @param rule `true` for its visible windows, `false` for none, an object of conditions (as for the `default` rule of `hs.windowfilter.create()`), or `null` to remove the application's rule so the default applies again
     * @returns This filter
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    setAppRule(app: string, rule: boolean | object | null): HSWindowFilter | null;

    /**
     * Sets the rule for applications that have no rule of their own
     * @param rule `true` for visible windows, `false` for none, an object of conditions, or `null` for every window with a standard role
     * @returns This filter
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    setDefaultRule(rule: boolean | object | null): HSWindowFilter | null;

    /**
     * Sets the rule every window must pass, whatever its application's rule says
     * @param rule `true` for visible windows only, `false` for none, an object of conditions, or `null` for no override rule
     * @returns This filter
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    setOverrideRule(rule: boolean | object | null): HSWindowFilter | null;

    /**
     * Allows an application's visible windows. The same as `setAppRule(app, true)`.
     * @param app The application's name or bundle ID
     * @returns This filter
     */
    allowApp(app: string): HSWindowFilter;

    /**
     * Rejects all of an application's windows. The same as `setAppRule(app, false)`.
     * @param app The application's name or bundle ID
     * @returns This filter
     */
    rejectApp(app: string): HSWindowFilter;

    /**
     * Sets the override rule's `currentSpace` condition, leaving its other conditions alone
     * @param value `true` to allow only windows in the current Space (along with minimized and hidden windows, which belong to every Space), `false` to reject them, or `null` to ignore Spaces
     * @returns This filter
     */
    setCurrentSpace(value: boolean | null): HSWindowFilter;

    /**
     * A new filter with the same rules, which can then be changed without affecting this one
     * @returns The new filter
     */
    duplicate(): HSWindowFilter;

    /**
     * Registers a listener for an event about this filter's windows. A filter with listeners
     * keeps working after you drop your reference to it, until its listeners are removed or it's
     * paused.
     * @param event The event to listen for
     * @param listener Called with the window, its application's name, and the event's name. Only `windowsChanged` passes `null`s, when there are no windows left
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    on(event: HSWindowFilterEvent, listener: (window: HSWindow | null, appName: string | null, event: string) => void): void;

    /**
     * Removes a listener registered with `on()` or `once()`
     * @param event The event it was registered for
     * @param listener The function originally registered
     */
    off(event: HSWindowFilterEvent, listener: (window: HSWindow | null, appName: string | null, event: string) => void): void;

    /**
     * Registers a listener that's called once, the next time the event happens, then removed
     * @param event The event to listen for
     * @param listener Called once
     * @throws {Error} Throws an Error on failure; wrap calls in try/catch to handle it.
     */
    once(event: HSWindowFilterEvent, listener: (window: HSWindow | null, appName: string | null, event: string) => void): void;

    /**
     * Stops calling this filter's listeners, until `resume()`. Its listeners stay registered.
     * A paused filter doesn't keep itself alive, so keep a reference to one you mean to resume.
     * @returns This filter
     */
    pause(): HSWindowFilter;

    /**
     * Starts calling this filter's listeners again after `pause()`
     * @returns This filter
     */
    resume(): HSWindowFilter;

    /**
     * The windows this filter allows that are to the right of a window, nearest first. Only windows on
     * screen count, so combine this with a `currentSpace` rule (or use
     * `hs.windowfilter.currentSpaceFilter`) to ignore windows on other Spaces cheaply.
     * @param options How to choose the windows
     * @returns The windows, nearest first
     */
    windowsToEast(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window this filter allows that is to the right of a window
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowEast(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows this filter allows that are to the left of a window, nearest first. Only windows on
     * screen count, so combine this with a `currentSpace` rule (or use
     * `hs.windowfilter.currentSpaceFilter`) to ignore windows on other Spaces cheaply.
     * @param options How to choose the windows
     * @returns The windows, nearest first
     */
    windowsToWest(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window this filter allows that is to the left of a window
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowWest(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows this filter allows that are above a window, nearest first. Only windows on
     * screen count, so combine this with a `currentSpace` rule (or use
     * `hs.windowfilter.currentSpaceFilter`) to ignore windows on other Spaces cheaply.
     * @param options How to choose the windows
     * @returns The windows, nearest first
     */
    windowsToNorth(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window this filter allows that is above a window
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowNorth(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): boolean;

    /**
     * The windows this filter allows that are below a window, nearest first. Only windows on
     * screen count, so combine this with a `currentSpace` rule (or use
     * `hs.windowfilter.currentSpaceFilter`) to ignore windows on other Spaces cheaply.
     * @param options How to choose the windows
     * @returns The windows, nearest first
     */
    windowsToSouth(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): HSWindow[];

    /**
     * Focuses the nearest window this filter allows that is below a window
     * @param options How to choose the windows
     * @returns `true` if a window was focused, `false` if there was none to focus
     */
    focusWindowSouth(options?: {
        /** The window to start from. Defaults to the focused window */
        window?: HSWindow;
        /** `true` to put windows that can be seen before windows hidden behind others */
        frontmost?: boolean;
        /** `true` to only consider windows within 45° of the direction, rather than anywhere on that side of the window */
        strict?: boolean;
    } | null): boolean;

    /**
     * This filter's rules, as an object `hs.windowfilter.create()` and `setRules()` accept, or
     * `null` for a filter made from a function
     */
    readonly rules: any | null;

    /**
     * How `windows()` sorts windows when not told otherwise: `"focusedLast"` (most recently
     * focused first, the default), `"focused"`, `"createdLast"` (newest first) or `"created"`.
     * Windows that existed before Hammerspoon started watching count as older than any created
     * since, in order of their IDs, and as focused in their order on screen, front to back.
     */
    sortOrder: string;

    /**
     * Whether this filter is paused
     */
    readonly isPaused: boolean;

}

/**
 * An event name for `hs.windowfilter.on()`, `hs.windowfilter.off()` and `hs.windowfilter.once()`
 *
 * - `"inaccessibleApplication"`: An application turned the Accessibility API off for itself, so no window filter can see its windows
 */
type HSWindowFilterModuleEvent = "inaccessibleApplication";

/**
 * An event name for `HSWindowFilter.on()`, `HSWindowFilter.off()` and `HSWindowFilter.once()`
 *
 * - `"windowCreated"`: A window was created
 * - `"windowDestroyed"`: A window was destroyed. Only its `id` can still be read
 * - `"windowMoved"`: A window was moved or resized, including going fullscreen
 * - `"windowFullscreened"`: A window went fullscreen
 * - `"windowUnfullscreened"`: A window left fullscreen
 * - `"windowMinimized"`: A window was minimized
 * - `"windowUnminimized"`: A window was unminimized
 * - `"windowHidden"`: A window's application was hidden
 * - `"windowUnhidden"`: A window's application was unhidden
 * - `"windowVisible"`: A window became visible: neither minimized nor hidden
 * - `"windowNotVisible"`: A window stopped being visible: it was minimized or hidden
 * - `"windowOnScreen"`: A window came on screen: visible, and in a Space currently shown
 * - `"windowNotOnScreen"`: A window went off screen
 * - `"windowInCurrentSpace"`: A window is now in a Space currently shown
 * - `"windowNotInCurrentSpace"`: A window is no longer in a Space currently shown
 * - `"windowFocused"`: A window gained focus
 * - `"windowUnfocused"`: A window lost focus
 * - `"windowTitleChanged"`: A window's title changed
 * - `"windowAllowed"`: A window is now allowed, emitted before any other event about it
 * - `"windowRejected"`: A window is no longer allowed, or was destroyed, emitted after the events that caused it
 * - `"hasWindow"`: The filter allows a window, having allowed none
 * - `"hasNoWindows"`: The filter no longer allows any windows
 * - `"windowsChanged"`: The set of allowed windows changed
 */
type HSWindowFilterEvent = "windowCreated" | "windowDestroyed" | "windowMoved" | "windowFullscreened" | "windowUnfullscreened" | "windowMinimized" | "windowUnminimized" | "windowHidden" | "windowUnhidden" | "windowVisible" | "windowNotVisible" | "windowOnScreen" | "windowNotOnScreen" | "windowInCurrentSpace" | "windowNotInCurrentSpace" | "windowFocused" | "windowUnfocused" | "windowTitleChanged" | "windowAllowed" | "windowRejected" | "hasWindow" | "hasNoWindows" | "windowsChanged";

/**
 * A connection to a SQLite database, as Node's `DatabaseSync` from `require('node:sqlite')`.
 *
 * Every method runs synchronously. Databases are opened with foreign key constraints enforced and
 * double-quoted string literals disabled, as in Node.
 *
 * Not implemented from Node: `function()`, `aggregate()`, `loadExtension()`,
 * `enableLoadExtension()`, `createSession()`, `applyChangeset()`, `backup()`,
 * `createTagStore()` and `Symbol.dispose`.
 */
declare namespace node {
}

/**
 * A connection to a SQLite database, as Node's `DatabaseSync` from `require('node:sqlite')`.
 *
 * Every method runs synchronously. Databases are opened with foreign key constraints enforced and
 * double-quoted string literals disabled, as in Node.
 *
 * Not implemented from Node: `function()`, `aggregate()`, `loadExtension()`,
 * `enableLoadExtension()`, `createSession()`, `applyChangeset()`, `backup()`,
 * `createTagStore()` and `Symbol.dispose`.
 */
declare class DatabaseSync {
    /**
     * Opens a SQLite database.
     *
     * Statements prepared on this database start with its `readBigInts`, `returnArrays`,
     * `allowBareNamedParameters` and `allowUnknownNamedParameters` settings.
     * @param path The path of the database file, or `":memory:"` for an in-memory database. A leading `~` is expanded to the home directory. Relative paths are relative to Hammerspoon's working directory, so use absolute paths.
     * @param options How to open the database
     */
    constructor(path: string, options?: {
        /** Open the database now. If `false`, call `open()` later. Defaults to `true` */
        open?: boolean;
        /** Open the database read-only. Defaults to `false` */
        readOnly?: boolean;
        /** Enforce foreign key constraints. Defaults to `true` */
        enableForeignKeyConstraints?: boolean;
        /** Accept double-quoted string literals. Defaults to `false` */
        enableDoubleQuotedStringLiterals?: boolean;
        /** Milliseconds to wait for a locked database before failing. Defaults to `0` */
        timeout?: number;
        /** Read INTEGER values as `BigInt`s. Defaults to `false` */
        readBigInts?: boolean;
        /** Return rows as arrays instead of objects. Defaults to `false` */
        returnArrays?: boolean;
        /** Allow named parameters without their prefix character. Defaults to `true` */
        allowBareNamedParameters?: boolean;
        /** Ignore named parameters that the statement doesn't use. Defaults to `false` */
        allowUnknownNamedParameters?: boolean;
    });

    /**
     * Opens the database. Only needed if it was constructed with `open: false`, or after
     * `close()`. Throws if the database is already open.
     */
    open(): void;

    /**
     * Closes the database, finalizing every statement prepared on it. Throws if the database
     * isn't open.
     */
    close(): void;

    /**
     * Runs one or more SQL statements, without returning any results. Statements run in order
     * until one fails, which throws.
     * @param sql The SQL to run
     */
    exec(sql: string): void;

    /**
     * Compiles a SQL statement so it can be run, any number of times, with different parameters.
     * Only the first statement in `sql` is compiled.
     * @param sql The SQL to compile
     * @returns The prepared statement
     */
    prepare(sql: string): StatementSync;

    /**
     * The file path of a database attached to this connection.
     * @param dbName The name of the attached database. Defaults to `"main"`.
     * @returns The path, or `null` for an in-memory database or an unknown name
     */
    location(dbName?: string): string | null;

    /**
     * Whether the database is currently open.
     */
    readonly isOpen: boolean;

    /**
     * Whether the database is inside a transaction. Throws if the database isn't open.
     */
    readonly isTransaction: boolean;

}

/**
 * A prepared statement, as Node's `StatementSync`. Made by `DatabaseSync.prepare()`; it can't be
 * constructed directly.
 *
 * Parameters are bound the same way for `run()`, `get()`, `all()` and `iterate()`: if the first
 * argument is an object (other than a typed array), its properties are bound to named
 * parameters (`:name`, `@name` or `$name`), and any remaining arguments are bound, in order, to
 * anonymous (`?`) parameters. Values convert as in Node:
 *
 * | JavaScript | SQLite |
 * |---|---|
 * | `null`, `undefined` | NULL |
 * | number | REAL (stored as INTEGER in columns with INTEGER affinity) |
 * | boolean | INTEGER 1 or 0 |
 * | bigint | INTEGER |
 * | string | TEXT |
 * | typed array (e.g. `Uint8Array`) | BLOB |
 *
 * Results come back as `null`, numbers (or `BigInt`s, see `setReadBigInts()`), strings and
 * `Uint8Array`s. An INTEGER too large to be a JS number throws, unless `readBigInts` is set.
 */
declare class StatementSync {
    /**
     * Runs the statement, and returns the number of rows it changed and the ID of the last row
     * inserted.
     * @param params Named parameters (an object) and/or anonymous parameters
     * @returns The rows changed and the last inserted row ID. These are `BigInt`s if `readBigInts` is set.
     */
    run(...params: any[]): { changes: number | bigint, lastInsertRowid: number | bigint };

    /**
     * Runs the statement and returns its first row.
     * @param params Named parameters (an object) and/or anonymous parameters
     * @returns The first row, as an object keyed by column name (or an array, if `returnArrays` is set), or `undefined` if there are no rows
     */
    get(...params: any[]): any;

    /**
     * Runs the statement and returns all of its rows.
     * @param params Named parameters (an object) and/or anonymous parameters
     * @returns The rows, each an object keyed by column name (or an array, if `returnArrays` is set)
     */
    all(...params: any[]): any[];

    /**
     * Runs the statement and returns an iterator over its rows, which are read as the iterator
     * is advanced. Running the statement again invalidates the iterator.
     * @param params Named parameters (an object) and/or anonymous parameters
     * @returns An iterator over the rows
     */
    iterate(...params: any[]): IterableIterator<any>;

    /**
     * Describes the columns the statement returns.
     * @returns One object per column: its name in the result (`name`), and, for a column read directly from a table, the original column name, database, table and declared type
     */
    columns(): Array<{ column: string | null, database: string | null, name: string, table: string | null, type: string | null }>;

    /**
     * Sets whether INTEGER values are read as `BigInt`s, including `run()`'s `changes` and
     * `lastInsertRowid`.
     * @param enabled Whether to read `BigInt`s
     */
    setReadBigInts(enabled: boolean): void;

    /**
     * Sets whether rows are returned as arrays of values instead of objects.
     * @param enabled Whether to return arrays
     */
    setReturnArrays(enabled: boolean): void;

    /**
     * Sets whether named parameters may be given without their prefix character (`{ id: 1 }`
     * for `:id`).
     * @param enabled Whether to allow bare names
     */
    setAllowBareNamedParameters(enabled: boolean): void;

    /**
     * Sets whether named parameters the statement doesn't use are ignored, rather than throwing.
     * @param enabled Whether to ignore unknown names
     */
    setAllowUnknownNamedParameters(enabled: boolean): void;

    /**
     * The statement's SQL, with each parameter replaced by the value most recently bound to it.
     */
    readonly expandedSQL: string | null;

    /**
     * The statement's SQL, as passed to `prepare()`.
     */
    readonly sourceSQL: string | null;

}

/**
 * Iterates over the rows of a statement, as returned by `StatementSync.iterate()`. It's a
 * standard JS iterator, so it works with `for...of`, spread syntax and iterator helpers.
 */
declare class StatementSyncIterator {
    /**
     * Reads the next row.
     * @returns The next row as `value`, or `done: true` (with `value` `null`) once there are no more rows
     */
    next(): { done: boolean, value: any };

    /**
     * Stops iterating, releasing the statement. `for...of` calls this when the loop exits early.
     * @returns `{ done: true, value: null }`
     */
    return(): { done: boolean, value: any };

}

/**
 * The JS-facing surface of Node's `util` module, reachable as `require('util')`.
 */
declare namespace util {
    /**
     * Returns a string representation of a value, intended for debugging.
     *
     * Objects, arrays, `Map`/`Set`, functions, dates, and errors are formatted the way
     * Node/browser consoles render them; a top-level string is returned as-is.
     * @param value The value to format.
     * @returns A formatted string.
     */
    function inspect(value: any): string;

}

