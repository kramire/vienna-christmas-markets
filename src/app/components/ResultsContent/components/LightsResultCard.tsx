import { StreetLights } from '../../../App.types'
import CardImage from '../../CardImage'
import FavoriteButton from '../../FavoriteButton'
import Image from 'next/image'
import { GOOGLE_MAPS_LINK, resultToImgUrlMapping } from '../../../App.constants'
import { useTranslations } from 'next-intl'

const LocationIcon = '/location.svg'

interface Props {
  result: StreetLights
  resultIdx: number
  isFavorite: boolean
  toggleFavorite: (id: number) => () => void
}

function LightsResultCard({ result, resultIdx, isFavorite, toggleFavorite }: Props) {
  const t = useTranslations('lightsPage')

  const { id, name, district, coordinates, locationType } = result

  const imgSrc = resultToImgUrlMapping[id]

  const googleMapsLink = `${GOOGLE_MAPS_LINK}&query=${coordinates.lat},${coordinates.lng}`

  return (
    <li key={id} className="flex w-full flex-col overflow-hidden rounded-lg shadow-md">
      <div className="relative h-64 w-full">
        <div className="absolute right-3 top-3 z-10 flex gap-2">
          <FavoriteButton isFavorite={isFavorite} onClick={toggleFavorite(id)} />
        </div>
        <CardImage imgSrc={imgSrc} altText={name} imageLoading={resultIdx <= 2 ? 'eager' : 'lazy'} />
      </div>
      <div className="flex w-full flex-1 flex-col justify-between space-y-4 p-4">
        <div className="flex items-baseline-last gap-2 flex-wrap">
          <h2 className="text-xl font-semibold text-green-950">{name}</h2>
          <p className="text-sm">{`(${locationType === 'STREET' ? t('street') : t('square')})`}</p>
        </div>
        <dl className="space-y-3 text-base sm:[&_dt]:font-normal sm:[&_img]:row-span-2 sm:[&_img]:mt-1">
          <div className="flex items-center gap-2">
            <Image src={LocationIcon} width={12} height={12} alt="" className="h-3 w-3" unoptimized />
            <dd>{t('district')}</dd>
            <p>•</p>
            <dt>
              <a href={googleMapsLink} className="underline" target="_blank">
                {district}
              </a>
            </dt>
          </div>
        </dl>
      </div>
    </li>
  )
}

export default LightsResultCard
