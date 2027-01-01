import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import { awards, certifications } from '@/data/experience';
import InkUnderline from './InkUnderline';

const linkClass =
  'inline-flex items-center gap-1.5 rounded-md font-inter text-sm font-bold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4';

/** Hackathon results and recognition, each with its proof, then the certificates. */
const Awards = () => (
  <section id="awards" className="bg-surface py-24 transition-colors duration-500">
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <h2 className="mb-6 font-poppins text-4xl font-black text-heading sm:text-5xl">
          Awards &amp;{' '}
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Results</span>
        </h2>
        <InkUnderline />
      </motion.div>

      <ol className="border-t border-subtle">
        {awards.map(award => (
          <li
            key={award.title}
            className="grid gap-x-10 gap-y-3 border-b border-subtle py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
          >
            <p
              className={`font-poppins font-black leading-none tracking-tight text-primary ${
                award.result.length <= 4 ? 'text-6xl md:text-7xl' : 'text-3xl leading-[1.1]'
              }`}
            >
              {award.result}
              {award.result.length <= 4 && <span className="ml-2 text-xl font-bold tracking-normal">place</span>}
            </p>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-poppins text-xl font-bold text-heading">{award.title}</h3>
                <span className="font-inter text-sm text-subtle">{award.period}</span>
              </div>
              <p className="mt-2 max-w-[60ch] font-inter text-base leading-relaxed text-body">{award.detail}</p>
              {(award.project || award.certificate) && (
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {award.project && (
                    <Link to={`/projects/${award.project}`} className={linkClass} aria-label={`See the project: ${award.title}`}>
                      See the project
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                  {award.certificate && (
                    <a
                      href={award.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      aria-label={`View certificate: ${award.title}`}
                    >
                      <FileText size={15} aria-hidden="true" />
                      View certificate
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mb-5 mt-14 font-poppins text-xl font-bold text-heading">Certificates</h3>
      <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
        {certifications.map(item => (
          <li key={item.title}>
            <p className="font-poppins font-bold text-heading">{item.title}</p>
            <p className="mt-1 font-inter text-sm leading-relaxed text-body">
              {item.detail} {item.period}.
            </p>
            {(item.credential || item.localProof) && (
              <a
                href={item.credential ?? item.localProof}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} mt-2`}
                aria-label={`View certificate: ${item.title}`}
              >
                {item.credential ? <ExternalLink size={15} aria-hidden="true" /> : <FileText size={15} aria-hidden="true" />}
                View certificate
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Awards;
