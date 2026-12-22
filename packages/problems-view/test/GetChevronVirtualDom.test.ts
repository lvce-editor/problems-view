import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getChevronDownVirtualDom, getChevronRightVirtualDom } from '../src/parts/GetChevronVirtualDom/GetChevronVirtualDom.ts'

test('getChevronDownVirtualDom returns correct dom structure', () => {
  const dom = getChevronDownVirtualDom('extra')
  expect(dom).toStrictEqual({
    childCount: 0,
    className: `${ClassNames.Chevron} MaskIconChevronDown extra`,
    type: VirtualDomElements.Div,
  })
})

test('getChevronRightVirtualDom returns correct dom structure', () => {
  const dom = getChevronRightVirtualDom('extra')
  expect(dom).toStrictEqual({
    childCount: 0,
    className: `${ClassNames.Chevron} MaskIconChevronRight extra`,
    type: VirtualDomElements.Div,
  })
})
