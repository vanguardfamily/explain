/* Маленькая книга, которая сама листается. */
export function FlipBook() {
  return (
    <span className="flip" aria-hidden="true">
      <span className="flip-in">
        <span className="flip-p l"><i /><i /><i /><i /></span>
        <span className="flip-p r"><b /><b /><b /><b /><b /></span>
        <span className="flip-leaf"><span className="flip-p r"><i /><i /><i /><i /></span><span className="flip-p l back"><b /><b /><b /><b /><b /></span></span>
      </span>
    </span>
  );
}
