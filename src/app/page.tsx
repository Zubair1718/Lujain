import HomeClient from '@/components/HomeClient';
import { HOME_BODY_HTML } from '@/data/homeTemplate';

export default function HomePage() {
  return <HomeClient bodyHtml={HOME_BODY_HTML} />;
}
