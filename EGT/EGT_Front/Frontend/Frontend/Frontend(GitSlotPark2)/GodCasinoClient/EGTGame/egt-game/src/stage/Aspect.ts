export class Aspect {
    private _width = 0
    private _height = 0
    private _ratio = 0

    x = 0
    y = 0

    constructor(width: number, height: number) {
        this._width = width
        this._height = height

        this._ratio = width / height
    }

    get width(): number {
        return this._width
    }

    set width(value: number) {
        this._height = value / this._ratio
        this._width = value
    }

    get height(): number {
        return this._height
    }

    set height(value: number) {
        this._width = value * this._ratio
        this._height = value
    }

    constrain(w: number, h: number): Aspect {
        this.x = 0
        this.y = 0

        if (w / h < this._ratio) {
            this.width = w
            this.y = (h - this._height) / 2.0
        } else {
            this.height = h
            this.x = (w - this._width) / 2.0
        }

        return this
    }

    crop(w: number, h: number): Aspect {
        this.x = 0
        this.y = 0

        if (w / h > this._ratio) {
            this.width = w
            this.y = (h - this._height) / 2.0
        } else {
            this.height = h
            this.x = (w - this._width) / 2.0
        }

        return this
    }
}
