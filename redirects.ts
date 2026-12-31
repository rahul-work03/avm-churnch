import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const churchBranchesRedirect = {
    destination: '/branches',
    permanent: true,
    source: '/church-branches',
  }

  const termsRedirect = {
    destination: '/terms-and-conditions',
    permanent: true,
    source: '/terms',
  }

  const shippingRedirect = {
    destination: '/shipping-and-delivery-policy',
    permanent: true,
    source: '/shipping-and-delivery',
  }

  const refundRedirect = {
    destination: '/cancellation-and-refund-policy',
    permanent: true,
    source: '/cancellation-and-refund',
  }

  return [churchBranchesRedirect, termsRedirect, shippingRedirect, refundRedirect]
}
