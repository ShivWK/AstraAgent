import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

const ResponseFormatter = ({ chat }: { chat: string }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        hr: () => (
          <hr className="my-5 border-t border-gray-800 dark:border-gray-400" />
        ),

        h1: ({ children }) => (
          <h1 className="mb-6 text-2xl font-semibold">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="my-4 text-xl font-semibold">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="my-4 text-lg font-medium">{children}</h3>
        ),

        p: ({ children }) => <p className="my-4">{children}</p>,

        ul: ({ children }) => (
          <ul className="mt-2 mb-3 list-disc pl-5">{children}</ul>
        ),

        ol: ({ children }) => (
          <ol className="mt-2 mb-3 list-decimal pl-5">{children}</ol>
        ),

        li: ({ children }) => <li className="mb-1">{children}</li>,

        table: ({ children }) => (
          <div className="my-5 overflow-hidden rounded-md border border-gray-700 dark:border-gray-500">
            <div className="custom-scrollbar w-full overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          </div>
        ),

        thead: ({ children }) => (
          <thead className="bg-blue-400 dark:bg-gray-800">{children}</thead>
        ),

        tbody: ({ children }) => (
          <tbody className="divide-y divide-gray-700 dark:divide-gray-500">
            {children}
          </tbody>
        ),

        tr: ({ children }) => (
          <tr className="border-b border-gray-700 last:border-b-0 dark:border-gray-500">
            {children}
          </tr>
        ),

        th: ({ children }) => (
          <th className="border-r border-gray-700 px-4 py-3 text-left font-semibold whitespace-nowrap last:border-r-0 dark:border-gray-500">
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td className="wrap-break-words border-r border-gray-700 px-4 py-3 align-top whitespace-normal last:border-r-0 dark:border-gray-500">
            {children}
          </td>
        ),
      }}
    >
      {chat}
    </ReactMarkdown>
  );
};

export default ResponseFormatter;
