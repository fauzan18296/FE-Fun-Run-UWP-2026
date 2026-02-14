import { RoutePages, router } from './web/routes/routesPage'

export default function App() {
  return (
    <>
    <RoutePages routes={router} />
    </>
  );
}