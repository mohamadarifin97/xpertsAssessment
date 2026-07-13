import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="flex items-center justify-between border-t border-gray-200 px-4 sm:px-0">
            <div className="-mt-px flex w-0 flex-1">
                {links[0].url ? (
                    <Link
                        href={links[0].url}
                        className="inline-flex items-center border-t-2 border-transparent pr-1 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
                        dangerouslySetInnerHTML={{ __html: links[0].label }}
                    />
                ) : (
                    <span
                        className="inline-flex items-center border-t-2 border-transparent pr-1 pt-4 text-sm font-medium text-gray-300"
                        dangerouslySetInnerHTML={{ __html: links[0].label }}
                    />
                )}
            </div>
            <div className="hidden md:-mt-px md:flex">
                {links.slice(1, -1).map((link, i) =>
                    link.url ? (
                        <Link
                            key={i}
                            href={link.url}
                            className={
                                'inline-flex items-center border-t-2 px-4 pt-4 text-sm font-medium ' +
                                (link.active
                                    ? 'border-indigo-500 text-indigo-600'
                                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700')
                            }
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ) : (
                        <span
                            key={i}
                            className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ),
                )}
            </div>
            <div className="-mt-px flex w-0 flex-1 justify-end">
                {links[links.length - 1].url ? (
                    <Link
                        href={links[links.length - 1].url}
                        className="inline-flex items-center border-t-2 border-transparent pl-1 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
                        dangerouslySetInnerHTML={{ __html: links[links.length - 1].label }}
                    />
                ) : (
                    <span
                        className="inline-flex items-center border-t-2 border-transparent pl-1 pt-4 text-sm font-medium text-gray-300"
                        dangerouslySetInnerHTML={{ __html: links[links.length - 1].label }}
                    />
                )}
            </div>
        </nav>
    );
}
