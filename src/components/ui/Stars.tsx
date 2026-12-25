import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';

export function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`} className="inline-flex gap-0.5 text-[#ffa800]">
      {[1, 2, 3, 4, 5].map((star) => {
        const Star = rating >= star - 0.25 ? FaStar : rating >= star - 0.75 ? FaStarHalfAlt : FaRegStar;
        return <Star key={star} size={size} />;
      })}
    </span>
  );
}

/** One star and the number. Products that nobody has reviewed yet show nothing. */
export function Rating({ value }: { value: number }) {
  if (value <= 0) return null;
  return (
    <span role="img" aria-label={`${value.toFixed(1)} out of 5 stars`} className="inline-flex items-center gap-1 text-sm tabular-nums">
      <FaStar size={13} className="text-[#ffa800]" />
      {value.toFixed(1)}
    </span>
  );
}

/** A form field with the values 1 to 5. */
export function StarsInput({ name }: { name: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] text-muted">Your rating *</legend>
      <div className="flex flex-row-reverse justify-end text-line">
        {[5, 4, 3, 2, 1].map((star) => (
          <label
            key={star}
            className="peer cursor-pointer px-0.5 peer-hover:text-[#ffa800] hover:text-[#ffa800] has-checked:text-[#ffa800] has-focus-visible:outline-2 [&:has(:checked)~label]:text-[#ffa800]"
          >
            <input type="radio" name={name} value={star} required className="sr-only" />
            <span className="sr-only">{star} stars</span>
            <FaStar size={26} aria-hidden />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
