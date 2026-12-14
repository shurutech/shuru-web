import "./index.css";

type ContentDivider = {
  mainText: string;
  subText?: string;
  bgColor?: string;
  textColor?: string;
  bodyLetterSpacing?: string;
  // can be used as heading or a small intro section with some subtitle or body
  //  if true, padding vertical would be reduced
  useWithOtherComponent?: boolean;
  // only one of body or cta can be present, CTA gets priority
  body?: string;
  cta?: {
    name: string;
    action: string;
    actionValue: string;
  };
};

export default function ContentDivider(data: ContentDivider) {
  /**
   * use bgcolor and text color if only sending text content without interactivity
   * do not pass if using CTA as well
   * does not have support for having similar color when hover, only #291f3b is supported for now
   */
  return (
    <div
      className="community"
      style={{
        backgroundColor: data.bgColor ? data.bgColor : "#291f3b",
      }}
    >
      <div
        className="c-wrapper"
        style={{ padding: data.useWithOtherComponent ? "20px 0" : undefined }}
      >
        <div
          className="item left"
          style={{
            width: !data.body && !data.cta ? "80%" : undefined,
          }}
        >
          {data.subText ? (
            <div
              className="subtext"
              style={{ color: data.textColor ? data.textColor : "#bcbcbcff" }}
            >
              {data.subText}
            </div>
          ) : null}
          <div
            style={{
              color: data.textColor ? data.textColor : "#FFFFFF",
            }}
            dangerouslySetInnerHTML={{ __html: data.mainText }}
          />
        </div>

        {data.cta ? (
          data.cta.action == "cta" ? (
            <button className="cta-btn">{data.cta.name}</button>
          ) : data.cta.action == "email" ? (
            <div className="item right">
              <a href={`mailto:${data.cta.actionValue}`}>{data.cta.name}</a>
            </div>
          ) : null
        ) : data.body ? (
          <div
            className="sub-body"
            style={{
              color: data.textColor ? data.textColor : "#b8b0c7ff",
              letterSpacing: data.bodyLetterSpacing
                ? data.bodyLetterSpacing
                : 0,
            }}
          >
            {data.body}
          </div>
        ) : null}
      </div>
    </div>
  );
}
