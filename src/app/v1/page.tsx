import { Banner } from '@/features/dashboard/Banner'
import { GameCard } from '@/features/dashboard/GameCard'
import { PersonCard } from '@/features/dashboard/PersonCard'
import { SearchFilter } from '@/features/dashboard/SearchFilter'
import { SectionTitle } from '@/features/dashboard/SectionTitle'
import { games, people } from '@/lib/data'

export default function DashboardPage() {
	return (
		<div className='mx-auto max-w-[420px] px-3'>
			<Banner />
			<SearchFilter />

			<SectionTitle>Barchasi</SectionTitle>
			<section className='grid grid-cols-3 gap-3 px-3'>
				{games.map(g => (
					<GameCard
						key={g.title}
						title={g.title}
						img={g.img}
						tag={(g as any).tag}
					/>
				))}
			</section>

			<SectionTitle>Bizni kimlar tavsiya etadi</SectionTitle>
			<section className='grid grid-cols-3 gap-3 px-3'>
				{people.map(p => (
					<PersonCard
						key={p.name}
						name={p.name}
						img={p.img}
						tag={(p as any).tag}
					/>
				))}
			</section>
		</div>
	)
}
