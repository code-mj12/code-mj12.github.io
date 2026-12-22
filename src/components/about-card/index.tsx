import { SanitizedAbout } from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';

const AboutCard = ({
  about,
  loading,
}: {
  about: SanitizedAbout;
  loading: boolean;
}) => {
  return (
    <div className="col-span-1 lg:col-span-2 card shadow-lg card-sm bg-base-100">
      <div className="card-body p-8">
        <h5 className="card-title">
          {loading ? (
            skeleton({ widthCls: 'w-32', heightCls: 'h-8' })
          ) : (
            <span className="text-base-content opacity-70">About</span>
          )}
        </h5>
        {about.summary && (
          <p className="text-base-content leading-relaxed">
            {loading
              ? skeleton({ widthCls: 'w-full', heightCls: 'h-16' })
              : about.summary}
          </p>
        )}
        {about.stats.length !== 0 && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
            {about.stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-box bg-base-200 px-4 py-3 text-center"
              >
                <div className="text-2xl font-bold text-primary">
                  {loading
                    ? skeleton({ widthCls: 'w-12', heightCls: 'h-6' })
                    : stat.value}
                </div>
                <div className="text-xs opacity-70 mt-1">
                  {loading
                    ? skeleton({ widthCls: 'w-20', heightCls: 'h-3' })
                    : stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutCard;
