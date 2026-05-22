import DiscoveryMap from '@/components/DiscoveryMap'

export default function MapPage() {
  const projectName = process.env.NEXT_PUBLIC_PROJECT_NAME ?? 'Discovery Map'
  return <DiscoveryMap projectName={projectName} />
}
