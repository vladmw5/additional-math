import { EqualableTo } from '../Interfaces/EqualableTo';
import { IsFieldOf } from '../Interfaces/IsFieldOf';
import { CanBeCastToComplex, ComplexLike } from './Complex.auxillary';

export class Complex
  implements EqualableTo<CanBeCastToComplex>, IsFieldOf<Complex>
{
  constructor(
    private readonly _real: number = 0,
    private readonly _imaginary: number = 0
  ) {}

  
  static copyOf(other: Complex): Complex {
    return new Complex(other.real, other.imaginary);
  }

  get copy(): Complex {
    return Complex.copyOf(this);
  }

  static from(complexLike: CanBeCastToComplex): Complex {
    if (typeof complexLike === 'number') {
      return new Complex(complexLike);
    }

    if (Array.isArray(complexLike)) {
      const [real, imaginary] = complexLike;
      return new Complex(real, imaginary);
    }

    return complexLike instanceof Complex
      ? complexLike.copy
      : new Complex(complexLike.real, complexLike.imaginary);
  }

  public get real() {
    return this._real;
  }

  public get imaginary() {
    return this._imaginary;
  }

  add(other: CanBeCastToComplex): Complex {
    const value = Complex.from(other);

    return new Complex(
      this.real + value.real,
      this.imaginary + value.imaginary
    );
  }

  subtract(other: CanBeCastToComplex): Complex {
    const value = Complex.from(other);

    return new Complex(
      this.real - value.real,
      this.imaginary - value.imaginary
    );
  }

  multiplyBy(other: CanBeCastToComplex): Complex {
    const value = Complex.from(other);

    // Scaling by a real: the full formula would yield NaN on infinite parts
    if (value.imaginary === 0) {
      return new Complex(this.real * value.real, this.imaginary * value.real);
    }

    return new Complex(
      this.real * value.real - this.imaginary * value.imaginary,
      this.imaginary * value.real + this.real * value.imaginary
    );
  }

  divideBy(other: CanBeCastToComplex): Complex {
    const value = Complex.from(other);

    if (value.isZero()) {
      return new Complex(Infinity);
    }

    // 1 / real keeps precision where inverse would overflow the squared magnitude
    return this.multiplyBy(
      value.imaginary === 0 ? 1 / value.real : value.inverse
    );
  }

  static oppositeOf(complex: CanBeCastToComplex) {
    const value = Complex.from(complex);

    return new Complex(-value.real, -value.imaginary);
  }

  get opposite(): Complex {
    return Complex.oppositeOf(this);
  }

  static inverseOf(complex: CanBeCastToComplex) {
    const value = Complex.from(complex);
    const magnitude = value.squaredMagnitude;

    return new Complex(
      value.real / magnitude,
      -value.imaginary / magnitude
    );
  }

  get inverse(): Complex {
    return Complex.inverseOf(this);
  }

  static zero() {
    return new Complex(0);
  }

  isZero(): boolean {
    return this.real === 0 && this.imaginary === 0;
  }

  static isZero(complex: CanBeCastToComplex): boolean {
    return Complex.from(complex).isZero();
  }

  static one() {
    return new Complex(1);
  }

  isOne(): boolean {
    return this.real === 1 && this.imaginary === 0;
  }

  static isOne(complex: CanBeCastToComplex): boolean {
    return Complex.from(complex).isOne();
  }

  static i(): Complex {
    return new Complex(0, 1);
  }

  isI(): boolean {
    return this.real === 0 && this.imaginary === 1;
  }

  static isI(complex: CanBeCastToComplex): boolean {
    return Complex.from(complex).isI();
  }

  isInfinite(): boolean {
    return this.real === Infinity || this.imaginary === Infinity;
  }

  equalsTo(other: CanBeCastToComplex): boolean {
    const value = Complex.from(other);

    return this.real === value.real && this.imaginary === value.imaginary;
  }

  static conjugateOf(complex: CanBeCastToComplex): Complex {
    const value = Complex.from(complex);

    return new Complex(value.real, -value.imaginary);
  }

  get conjugate(): Complex {
    return Complex.conjugateOf(this);
  }

  static squaredMagnitudeOf(complex: CanBeCastToComplex): number {
    const value = Complex.from(complex);

    return value.real ** 2 + value.imaginary ** 2;
  }

  get squaredMagnitude(): number {
    return Complex.squaredMagnitudeOf(this);
  }

  static magnitudeOf(complex: CanBeCastToComplex): number {
    return Math.sqrt(Complex.from(complex).squaredMagnitude);
  }

  get magnitude(): number {
    return Complex.magnitudeOf(this);
  }

  static argumentOf(complex: CanBeCastToComplex): number {
    const value = Complex.from(complex);

    if (value.real === 0) {
      return value.imaginary > 0
        ? Math.PI / 2
        : value.imaginary < 0
        ? (3 * Math.PI) / 2
        : NaN;
    }

    return Math.atan2(value.imaginary, value.real);
  }

  get argument(): number {
    return Complex.argumentOf(this);
  }

  static squared(complex: CanBeCastToComplex): Complex {
    const value = Complex.from(complex);

    return value.imaginary === 0
      ? new Complex(value.real ** 2)
      : value.multiplyBy(value);
  }

  get squared(): Complex {
    return Complex.squared(this);
  }

  static sqrt(complex: CanBeCastToComplex): [Complex, Complex] {
    const { real, imaginary } = Complex.from(complex);
    const squareRoot = new Complex(
      Math.sqrt((real + Math.sqrt(real ** 2 + imaginary ** 2)) / 2),
      Math.sign(imaginary) *
        Math.sqrt((-real + Math.sqrt(real ** 2 + imaginary ** 2)) / 2)
    );
    return [squareRoot, squareRoot.opposite];
  }

  get sqrt(): [Complex, Complex] {
    return Complex.sqrt(this);
  }

}
