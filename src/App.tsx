import {AppShell} from '@astryxdesign/core/AppShell';
import {Button} from '@astryxdesign/core/Button';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Theme} from '@astryxdesign/core/theme';
import {TopNav, TopNavHeading, TopNavItem} from '@astryxdesign/core/TopNav';
import {defaultThemeSlug, themes} from './astryx-themes';
import Shop from './pages/Shop';
import {shop} from './shop';

export default function App() {
  const isPhone = useMediaQuery('(max-width: 767px)');
  return (
    <Theme theme={themes[defaultThemeSlug]}>
      <AppShell
        height="auto"
        variant="surface"
        topNav={
          <TopNav
            heading={<TopNavHeading heading={shop.name} headingHref="#top" />}
            endContent={
              <Button label={isPhone ? 'Call' : 'Call the shop'} variant="primary" href={shop.phoneHref} />
            }>
            <TopNavItem label="Bangle styles" href="#styles" />
            <TopNavItem label="Find your size" href="#size" />
            <TopNavItem label="Message" href="#message" />
            <TopNavItem label="Visit" href="#visit" />
          </TopNav>
        }>
        <Shop />
      </AppShell>
    </Theme>
  );
}
