import { Tab, TabList } from '@astryxdesign/core/TabList'
import AmbreTheme from './AmbreTheme'

type Props = { labels: string[]; value: string; onChange: (value: string) => void; panelId: string }

/** Lazy-loaded by src/sections/Menu.tsx. */
export default function MenuTabs({ labels, value, onChange, panelId }: Props) {
  return (
    <AmbreTheme>
      <TabList role="tablist" aria-label="Menu" size="lg" value={value} onChange={onChange}>
        {labels.map((label) => (
          <Tab key={label} value={label} label={label} panelId={panelId} />
        ))}
      </TabList>
    </AmbreTheme>
  )
}
