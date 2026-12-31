/** Inlines a component's own stylesheet. Works in server and client components, no extra dependency. */
export default function Css({ children }: { children: string }) {
  return <style dangerouslySetInnerHTML={{ __html: children }} />
}
