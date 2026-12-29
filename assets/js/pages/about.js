/** About page: promises and process come from content/site.js. */
import { promises, process } from '../../../content/site.js';
import { stepsList, tiles } from '../components/cards.js';
import { $ } from '../components/utils.js';

export function init() {
  $('#promises').innerHTML = tiles(promises);
  $('#steps').innerHTML = stepsList(process);
}
