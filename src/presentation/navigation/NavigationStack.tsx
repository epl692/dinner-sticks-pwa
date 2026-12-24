import { useEffect, useRef } from 'react'
import { FamilyScreen } from '../screens/Family/FamilyScreen'
import { HomeScreen } from '../screens/Home/HomeScreen'
import { PoolManagementScreen } from '../screens/PoolManagement/PoolManagementScreen'
import { PoolSwitcherScreen } from '../screens/PoolSwitcher/PoolSwitcherScreen'
import { WeeklyDrawScreen } from '../screens/WeeklyDraw/WeeklyDrawScreen'
import { useNavigationStack, type ScreenName } from './useNavigationStack'

const TITLES: Record<ScreenName, string> = {
  home: "This week's sticks",
  weeklyDraw: "This week's draw",
  poolManagement: 'Meal ideas',
  poolSwitcher: 'Pools',
  family: 'Family',
}

export function NavigationStack() {
  const current = useNavigationStack((s) => s.stack[s.stack.length - 1])

  // There are no URLs, so the title and focus are what announce a change of screen.
  const previous = useRef(current)
  useEffect(() => {
    document.title = `${TITLES[current]} - Dinner Sticks`
    if (previous.current === current) return
    previous.current = current
    const heading = document.querySelector<HTMLElement>('main h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus()
  }, [current])

  switch (current) {
    case 'home':
      return <HomeScreen />
    case 'weeklyDraw':
      return <WeeklyDrawScreen />
    case 'poolManagement':
      return <PoolManagementScreen />
    case 'poolSwitcher':
      return <PoolSwitcherScreen />
    case 'family':
      return <FamilyScreen />
  }
}
