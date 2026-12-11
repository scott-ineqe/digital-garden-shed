import { createServerHandler } from '@tanstack/react-start/server';
import { routeTree } from './routeTree.gen';

export default createServerHandler({
  routeTree,
});
