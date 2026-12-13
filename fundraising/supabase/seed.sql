-- Generated from seed_irish_funders.json. Re-run: npm run seed
insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$community-foundation-ireland$$, $$Community Foundation Ireland$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://www.communityfoundation.ie/apply-for-funding/$$, 200,
  array[$$community$$, $$wellbeing$$, $$core funding$$, $$health$$], '{}', $$National grant-maker. Open rounds are published on the site and submitted only through the grants portal.$$,
  $$https://www.communityfoundation.ie/apply-for-funding/$$, null, null,
  $$No single rule covers every round. Each open round states whether another donor must contribute. Read that round before you apply. Do not assume a euro-for-euro match.$$, null,
  $$Rounds open through the year. Use the fund page for the current closing time.$$, $$Grant size depends on the round.$$, '{}',
  true, $$A fit for unrestricted or community wellbeing asks when the live criteria allow them.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$collaborating-for-impact-2026$$, $$Collaborating for Impact Fund 2026$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://www.communityfoundation.ie/grants/collaborating-for-impact-fund-2026/$$, 200,
  array[$$community$$, $$core funding$$, $$national$$], '{}', $$Administered by Community Foundation Ireland for the Department of Rural and Community Development and the Gaeltacht. Two strands, depending on existing public and philanthropic relationships.$$,
  $$https://www.communityfoundation.ie/grants/collaborating-for-impact-fund-2026/$$, $$Community Foundation Ireland is running the Collaborating for Impact Fund 2026 for the Department of Rural and Community Development and the Gaeltacht.$$, $$https://www.communityfoundation.ie/grants/collaborating-for-impact-fund-2026/$$,
  $$The fund has two strands tied to whether you already work with public bodies or philanthropy. Read the criteria for whether other money must sit beside this grant. Do not describe it as a 1:1 match unless the current guide says that in plain words.$$, null,
  $$Read the fund page for the current stage and closing time.$$, $$See the published criteria.$$, '{}',
  true, $$Use only if the charity's work matches the published strands.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$rethink-ireland$$, $$Rethink Ireland$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://rethinkireland.ie/open-funds/$$, 200,
  array[$$health$$, $$mental health$$, $$social enterprise$$, $$wellbeing$$], '{}', $$Funds social innovations, including a health theme, with cash and non-cash support.$$,
  $$https://rethinkireland.ie/open-funds/$$, null, null,
  $$Many Rethink funds pay the grant and add non-cash support such as an accelerator place. A specific fund may still set its own contribution rule. Read the live criteria. Do not assume a euro-for-euro match.$$, null,
  $$The open-funds page is the live list. It can say that nothing is open.$$, $$Awards vary by fund. Some are larger than a €30,000 step-in.$$, '{}',
  true, $$The open-funds page returned 200 on 13 December 2026. It can say that nothing is currently open.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$clare-communities-fund$$, $$Clare Communities Fund (Round 2)$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://rethinkireland.ie/current_fund/clare-communities-fund-round-2/$$, 200,
  array[$$community$$, $$wellbeing$$, $$social inclusion$$], array[$$Clare$$], $$County Clare only. Rethink Ireland with the Michael Guinee Charitable Foundation and the Department of Rural and Community Development and the Gaeltacht via the Dormant Accounts Fund.$$,
  $$https://rethinkireland.ie/current_fund/clare-communities-fund-round-2/$$, $$Round 2 of the Clare Communities Fund is a published open call for County Clare projects on participation, accessibility, and social inclusion.$$, $$https://rethinkireland.ie/current_fund/clare-communities-fund-round-2/$$,
  $$The published award is a cash grant plus non-cash accelerator support. Do not add a match requirement that the fund page does not state.$$, $$2026-12-07$$,
  $$Closes 7 December 2026 at 1pm. County Clare organisations only.$$, $$Up to €67,500 over 18 months for up to eight projects. The board can award less.$$, '{}',
  true, $$Hide this from charities with no Clare work.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$ireland-funds$$, $$The Ireland Funds$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://irelandfunds.org/grants/$$, 200,
  array[$$community$$, $$wellbeing$$, $$peace$$], '{}', $$Philanthropic grants page for the island of Ireland.$$,
  $$https://irelandfunds.org/grants/$$, null, null,
  $$Read the current round. Do not assume a euro-for-euro match. A June 2025 government supports table said no Ireland Funds stream was open at that date. Recheck the grants page.$$, null,
  $$Confirm whether a round is actually open before spending time on an application.$$, $$Varies by round.$$, '{}',
  true, $$Treat as a watch list when the page says nothing is open.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$st-stephens-green-trust$$, $$St Stephen's Green Trust$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$foundation$$, $$cash_budget$$,
  $$high$$, $$https://www.ssgt.ie/$$, 200,
  array[$$social justice$$, $$advocacy$$, $$community$$], '{}', $$Independent social-justice grant-maker working across the island of Ireland since 1992.$$,
  $$https://www.ssgt.ie/$$, null, null,
  $$SSGT makes its own grants. Do not describe a match rule that is not on the current programme page.$$, null,
  $$Many programmes are by contact rather than a standing open call. Read the current programme before applying.$$, $$Usually modest social-justice grants. Confirm the live range.$$, '{}',
  true, $$The about page URL should be rechecked before it is printed. The homepage returned 200 on the first check and a later bot check was flaky.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$katharine-howard-foundation$$, $$Katharine Howard Foundation$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$foundation$$, $$cash_budget$$,
  $$medium$$, $$https://www.khf.ie/$$, 200,
  array[$$children$$, $$family$$, $$early years$$], '{}', $$Irish foundation. Public site checks have been flaky (200, then 403 from this network). Do not print the link unless a fresh check returns 200.$$,
  null, null, null,
  $$Read the current guidelines. Do not assume a euro-for-euro match.$$, null,
  $$See the website when it loads.$$, $$Confirm the live range.$$, '{}',
  true, $$Deprioritise for adult-only mental health services. Better fit when the charity works with children or families.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$social-entrepreneurs-ireland$$, $$Social Entrepreneurs Ireland$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://socialentrepreneurs.ie/$$, 200,
  array[$$social enterprise$$, $$community$$], '{}', $$Supports social entrepreneurs in Ireland with awards and development support.$$,
  $$https://socialentrepreneurs.ie/$$, null, null,
  $$Awards are the funder's own money plus support. Read the current call before mentioning any contribution from another donor.$$, null,
  $$Use the site for the current application window.$$, $$Award programmes, not an open corporate CSR ladder.$$, '{}',
  true, $$Fit when the charity is structured as a social enterprise and wants development support, not only a CSR step-in.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$genio$$, $$Genio$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$foundation$$, $$cash_budget$$,
  $$high$$, $$https://www.genio.ie/$$, 200,
  array[$$mental health$$, $$disability$$, $$health$$, $$public services$$], '{}', $$Irish organisation working on social-service change, including disability and mental health.$$,
  $$https://www.genio.ie/$$, null, null,
  $$Genio programmes set their own rules. Read the live programme. Do not invent a match.$$, null,
  $$Often by programme rather than a standing public form. Confirm what is open.$$, $$Programme-specific.$$, '{}',
  true, $$Strong theme overlap with mental health. Still confirm a live opportunity before drafting an application.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$irish-youth-foundation$$, $$Irish Youth Foundation$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$portal$$, $$cash_budget$$,
  $$high$$, $$https://iyf.ie/$$, 200,
  array[$$youth$$, $$children$$, $$wellbeing$$], '{}', $$Grants and support for work with children and young people in Ireland.$$,
  $$https://iyf.ie/$$, null, null,
  $$Read the current grant round. Do not assume a euro-for-euro match.$$, null,
  $$See the website for open rounds.$$, $$Youth grants. Often in a small-to-mid range. Confirm before asking.$$, '{}',
  true, $$Deprioritise when the charity supports adults only.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$one-foundation$$, $$One Foundation$$, $$grant$$, $$philanthropy$$,
  $$foundation$$, $$foundation$$, $$cash_budget$$,
  $$high$$, $$https://www.onefoundation.ie/$$, 200,
  array[$$children$$, $$youth$$, $$social justice$$], '{}', $$Irish philanthropic foundation. Often works with a small number of organisations rather than a wide open call.$$,
  $$https://www.onefoundation.ie/$$, null, null,
  $$One Foundation funds from its own resources. Do not invent a match rule.$$, null,
  $$Do not treat the website as an open application form unless it currently says so.$$, $$Relationship funder. Confirm whether unsolicited proposals are accepted.$$, '{}',
  true, $$Keep on the watch list. Do not promise the charity that an application route is open.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$vodafone-ireland-foundation$$, $$Vodafone Ireland Foundation$$, $$foundation$$, $$telecoms$$,
  $$foundation$$, $$foundation$$, $$cash_budget$$,
  $$high$$, $$https://www.vodafone.ie/about-us/press$$, 200,
  array[$$digital inclusion$$, $$community$$, $$older people$$], '{}', $$Corporate foundation. Hi Digital is its published inclusion programme for older people, including work with community partners.$$,
  $$https://enterprise.gov.ie/en/what-we-do/supports-for-smes/digital-transformation/charter-for-digital-inclusion/case-studies/case-study-vodafone-foundation-in-ireland-hi-digital.html$$, $$Vodafone Foundation Ireland's Hi Digital programme, including a fund run with Rethink Ireland, is published work on digital inclusion for older people.$$, $$https://rethinkireland.ie/awarded_fund/hi-digital-fund/$$,
  $$Hi Digital Fund awards have already been made. This is not an open call. A new conversation would be about a future gift the foundation funds itself, not a euro-for-euro match, unless they say otherwise.$$, null,
  $$No open deadline is stored. Do not pitch Hi Digital as a live application.$$, $$Foundation gifts vary. The step-in ladder is a conversation, not a published price list.$$, '{}',
  true, $$Use the geographic reporting angle. Do not claim a mental-health partnership that is not public.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$esb$$, $$ESB$$, $$corporate$$, $$infrastructure$$,
  $$infrastructure$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://esb.ie/sustainability$$, 200,
  array[$$community$$, $$just transition$$, $$infrastructure$$], '{}', $$National energy company. Sustainability pages are public. This record is the ESB group, not the Electric Ireland Darkness Into Light sponsorship.$$,
  $$https://esb.ie/sustainability$$, null, null,
  $$Ask ESB only for money it would fund itself. Do not describe a match unless a live fund guide says so.$$, null,
  $$No single public deadline is stored.$$, $$Confirm whether the route is a community fund or a partnership.$$, '{}',
  true, $$Electric Ireland, the retail brand, is a separate occupied door with Pieta. Do not merge the two records.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$bank-of-ireland$$, $$Bank of Ireland$$, $$corporate$$, $$financial services$$,
  $$other$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://personalbanking.bankofireland.com/sustainability/$$, 200,
  array[$$community$$, $$financial wellbeing$$], '{}', $$National retail bank. A sustainability page is public.$$,
  $$https://personalbanking.bankofireland.com/sustainability/$$, null, null,
  $$Treat a bank community grant as money the bank can fund in full unless the live criteria demand another donor.$$, null,
  $$Confirm the live community programme before citing a date.$$, $$Community grants are often in the step-in range. Confirm before asking.$$, '{}',
  true, $$The homepage redirected to this sustainability URL and that URL returned 200.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$laya-healthcare$$, $$Laya Healthcare$$, $$corporate$$, $$health insurance$$,
  $$health_insurer$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.layahealthcare.ie/$$, 200,
  array[$$health$$, $$mental health$$, $$workplace wellbeing$$, $$health equity$$], '{}', $$Irish health insurer.$$,
  $$https://www.layahealthcare.ie/$$, null, null,
  $$A partnership ask should be an amount Laya can fund in full. No public euro-for-euro match is stored.$$, null,
  $$No public grant deadline. A short call is the route.$$, $$Confirm the community or foundation budget. Use the €5,000–€30,000 ladder only as a step-in, not as their published scheme.$$, '{}',
  true, $$Do not name a Laya research report until a source URL from the last 18 months returns 200. Do not lecture them about their own health cover.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$vhi$$, $$Vhi$$, $$corporate$$, $$health insurance$$,
  $$health_insurer$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www1.vhi.ie/$$, 200,
  array[$$health$$, $$mental health$$, $$workplace wellbeing$$], '{}', $$Irish health insurer. The public site redirected to www1.vhi.ie and returned 200.$$,
  $$https://www1.vhi.ie/$$, null, null,
  $$Ask for an amount Vhi can fund in full. No match rule is stored.$$, null,
  $$No public deadline is stored.$$, $$Confirm a live community budget before naming a figure.$$, '{}',
  true, $$Same health-insurer playbook as Laya. Do not invent a joint research piece.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$irish-life$$, $$Irish Life$$, $$corporate$$, $$health insurance$$,
  $$health_insurer$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.irishlife.ie/$$, 200,
  array[$$health$$, $$wellbeing$$, $$workplace wellbeing$$], '{}', $$Irish life, pensions, and health group.$$,
  $$https://www.irishlife.ie/$$, null, null,
  $$Ask for an amount Irish Life can fund in full. No match rule is stored.$$, null,
  $$No public deadline is stored.$$, $$Confirm the live community or foundation route.$$, '{}',
  true, $$Use the insurer playbook only where it stays true. Do not claim a clinical speaking slot on a product platform unless the charity has a tagged clinician and the company has a published platform.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$pfizer-ireland$$, $$Pfizer Ireland$$, $$corporate$$, $$pharma$$,
  $$multi_site_pharma$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.pfizer.ie/$$, 200,
  array[$$health$$, $$health equity$$, $$mental health$$], array[$$Cork$$, $$Dublin$$, $$Kildare$$], $$Pfizer Ireland publishes manufacturing in Ringaskiddy (Cork), Newbridge (Kildare), and Grange Castle (Dublin), plus offices in Ringsend, Dublin 4.$$,
  $$https://www.pfizer.ie/careers/life-at-pfizer-in-ireland$$, null, null,
  $$Ask for an amount Pfizer can fund in full. No public match rule is stored.$$, null,
  $$No public community deadline is stored.$$, $$Multi-site step-in. Confirm budget with a real contact. Do not quote the 2022 Grange Castle capital investment as a community grant.$$, '{}',
  true, $$One streamed session across Irish sites is the tier 2/3 shape, and only if the charity has speaker bandwidth. Switchboard +353 1 4676500 is the general line, not a named funder.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$medtronic$$, $$Medtronic$$, $$corporate$$, $$medtech$$,
  $$regional_medtech$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.medtronic.com/ie-en/index.html$$, 200,
  array[$$health$$, $$health equity$$, $$regional$$], array[$$Galway$$], $$The Ireland locations page lists the principal executive office at Building 2, Parkmore Business Park West, Co. Galway, H91 4K49.$$,
  $$https://www.medtronic.com/en-ie/our-company/locations.html$$, null, null,
  $$Ask for an amount Medtronic can fund in full. Keep the relationship non-commercial. No match rule is stored.$$, null,
  $$No public deadline is stored.$$, $$Regional step-in around Galway. Confirm the community budget before asking.$$, '{}',
  true, $$Name Galway only. The page read on 13 December 2026 did not list Athlone in the fetched text, so Athlone is not stated.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$boston-scientific$$, $$Boston Scientific$$, $$corporate$$, $$medtech$$,
  $$regional_medtech$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.bostonscientific.com/en-US/about-us/locations.html$$, 200,
  array[$$health$$, $$regional$$, $$health equity$$], array[$$Galway$$, $$Cork$$, $$Tipperary$$], $$The official locations page lists manufacturing in Galway (Ballybrit), Cork (Model Farm Road), and Clonmel, Co. Tipperary.$$,
  $$https://www.bostonscientific.com/en-US/about-us/locations.html$$, null, null,
  $$Ask for an amount the company can fund in full. Keep it non-commercial. No match rule is stored.$$, null,
  $$No public deadline is stored.$$, $$Regional step-in. Confirm a community budget. Do not treat the locations page as a grant portal.$$, '{}',
  true, $$Use county impact only for Galway, Cork, or Tipperary when the charity actually works there.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$stryker$$, $$Stryker$$, $$corporate$$, $$medtech$$,
  $$regional_medtech$$, $$direct_csr$$, $$cash_budget$$,
  $$medium$$, $$https://www.stryker.com/ie/en/index.html$$, 200,
  array[$$health$$, $$medtech$$], '{}', $$Stryker publishes an Ireland site. Plant towns were not on the homepage text read on 13 December 2026, so none are named.$$,
  $$https://www.stryker.com/ie/en/index.html$$, null, null,
  $$Ask for an amount Stryker can fund in full. No match rule is stored.$$, null,
  $$No public community deadline is stored.$$, $$Confirm an Irish community route before asking.$$, '{}',
  true, $$The Ireland homepage carried 2026 product and leadership news. That is not a mental-health community programme. Do not cite it as one.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$jazz-pharmaceuticals$$, $$Jazz Pharmaceuticals$$, $$corporate$$, $$pharma$$,
  $$other$$, $$direct_csr$$, $$cash_budget$$,
  $$medium$$, $$https://www.jazzpharma.com/$$, 200,
  array[$$health$$], '{}', $$Company site returned 200. An Irish campus was not copied because this check did not read an Ireland locations page.$$,
  $$https://www.jazzpharma.com/$$, null, null,
  $$No match rule is stored. Confirm any Irish community route before asking.$$, null,
  $$None stored.$$, $$Do not assume a step-in budget.$$, '{}',
  true, $$Lower confidence until an Irish page is checked.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$johnson-johnson$$, $$Johnson & Johnson$$, $$corporate$$, $$pharma$$,
  $$multi_site_pharma$$, $$direct_csr$$, $$cash_budget$$,
  $$low$$, $$https://www.jnj.com/$$, 200,
  array[$$health$$], '{}', $$Only the global homepage was checked. Irish sites are not named.$$,
  $$https://www.jnj.com/$$, null, null,
  $$No Irish match rule is stored.$$, null,
  $$None stored.$$, $$Do not pitch from the global homepage alone.$$, '{}',
  false, $$Kept in the cache so a later Irish page can be attached. Default off because the Ireland footprint is not verified here.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$three-ireland$$, $$Three Ireland$$, $$corporate$$, $$telecoms$$,
  $$telecoms$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.three.ie/$$, 200,
  array[$$community$$, $$digital inclusion$$], '{}', $$Irish mobile network. Homepage returned 200. A guessed about-page URL returned 404 and is not stored.$$,
  $$https://www.three.ie/$$, null, null,
  $$Ask for an amount Three can fund in full. No match rule is stored.$$, null,
  $$None stored.$$, $$Telecoms community budgets exist in Ireland. Confirm Three's current route.$$, '{}',
  true, $$Do not attach an old ISPCC story unless a current page is checked.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$bord-gais-energy$$, $$Bord Gáis Energy$$, $$corporate$$, $$infrastructure$$,
  $$infrastructure$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.bordgaisenergy.ie/$$, 200,
  array[$$community$$, $$energy$$], '{}', $$Irish energy supplier. Distinct from Electric Ireland.$$,
  $$https://www.bordgaisenergy.ie/$$, null, null,
  $$Ask for an amount Bord Gáis Energy can fund in full. No match rule is stored.$$, null,
  $$None stored.$$, $$Confirm a community or foundation route.$$, '{}',
  true, $$Do not confuse this brand with the Electric Ireland and Pieta lock-in.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$zurich-ireland$$, $$Zurich Ireland$$, $$corporate$$, $$insurance$$,
  $$other$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.zurich.ie/$$, 200,
  array[$$community$$], '{}', $$Irish insurance site returned 200.$$,
  $$https://www.zurich.ie/$$, null, null,
  $$No match rule is stored.$$, null,
  $$None stored.$$, $$Confirm whether community money is a direct gift or a public vote before spending time.$$, '{}',
  true, $$If the live route is a customer vote, move the decision route to staff_vote_poll and exclude it.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$microsoft-ireland$$, $$Microsoft Ireland$$, $$corporate$$, $$technology$$,
  $$other$$, $$direct_csr$$, $$cash_budget$$,
  $$medium$$, $$https://www.microsoft.com/en-ie$$, 200,
  array[$$digital inclusion$$, $$community$$], array[$$Dublin$$], $$Ireland locale of the Microsoft site returned 200. A specific campus address was not copied.$$,
  $$https://www.microsoft.com/en-ie$$, null, null,
  $$No match rule is stored.$$, null,
  $$None stored.$$, $$Technology philanthropy is often global. Confirm an Irish community route.$$, '{}',
  true, $$Secondary to health, pharma, medtech, and telecoms cash budgets.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$diageo$$, $$Diageo$$, $$corporate$$, $$alcohol$$,
  $$other$$, $$direct_csr$$, $$ethical_review$$,
  $$medium$$, $$https://www.diageo.com/en$$, 200,
  array[$$community$$], '{}', $$Global drinks company. Homepage returned 200.$$,
  $$https://www.diageo.com/en$$, null, null,
  $$Not a recommended route for charities that exclude alcohol.$$, null,
  $$None.$$, $$Hard-filtered when the charity excludes alcohol.$$, '{}',
  true, $$Present only so the ethical filter can remove it. Sector is alcohol.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$flutter$$, $$Flutter$$, $$corporate$$, $$gambling$$,
  $$other$$, $$direct_csr$$, $$ethical_review$$,
  $$low$$, $$https://flutter.com/$$, 200,
  '{}', '{}', $$Gambling group. Homepage returned 200.$$,
  $$https://flutter.com/$$, null, null,
  $$Not a recommended route for charities that exclude gambling.$$, null,
  $$None.$$, $$Hard-filtered when the charity excludes gambling.$$, '{}',
  true, $$Present only so the ethical filter can remove it. Sector is gambling.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$electric-ireland$$, $$Electric Ireland$$, $$corporate$$, $$energy$$,
  $$infrastructure$$, $$direct_csr$$, $$cash_budget$$,
  $$high$$, $$https://www.electricireland.ie/residential/about-us/our-sponsorships/darkness-into-light$$, 200,
  array[$$suicide prevention$$, $$community$$], '{}', $$Retail energy brand of the ESB group.$$,
  $$https://www.electricireland.ie/residential/about-us/our-sponsorships/darkness-into-light$$, $$Electric Ireland is the published sponsor of Pieta's Darkness Into Light and said in 2026 that the sponsorship was renewed for three more years.$$, $$https://www.electricireland.ie/residential/about-us/our-sponsorships/darkness-into-light$$,
  $$Not an open door. The public mental-health sponsorship is Pieta.$$, null,
  $$Do not book staff time on this door unless the user overrides the occupied flag.$$, $$Occupied.$$, array[$$Pieta$$],
  true, $$Default exclude because of the Pieta lock-in. ESB group is a different record.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$lidl-ireland$$, $$Lidl Ireland$$, $$corporate$$, $$retail$$,
  $$other$$, $$staff_vote_poll$$, $$staff_vote$$,
  $$high$$, $$https://corporate.lidl.ie/$$, 200,
  array[$$carers$$, $$community$$], '{}', $$National retailer. Colleague charity-partner route.$$,
  $$https://corporate.lidl.ie/press-room/pressreleases/2026/fci-1m-reached$$, $$Lidl Ireland's published charity partner is Family Carers Ireland, with a million-euro colleague and customer fundraising partnership.$$, $$https://corporate.lidl.ie/press-room/pressreleases/2026/fci-1m-reached$$,
  $$This is a colleague fundraising partnership, not a direct CSR grant that covers 100% of a project budget.$$, null,
  $$Default exclude.$$, $$Staff and customer fundraising. Poor fit for a lean team.$$, array[$$Family Carers Ireland$$],
  false, $$Excluded twice: staff charity-partner route, and occupied by Family Carers Ireland.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$applegreen$$, $$Applegreen$$, $$corporate$$, $$retail$$,
  $$other$$, $$staff_vote_poll$$, $$staff_vote$$,
  $$high$$, $$https://applegreenstores.com/charity/$$, 200,
  array[$$youth$$, $$mental health$$], '{}', $$Forecourt retailer. Employee charitable fund.$$,
  $$https://applegreenstores.com/charity/$$, $$Applegreen has committed its 2026–2028 charitable fund to Jigsaw, with a target of at least €1 million.$$, $$https://applegreenstores.com/charity/$$,
  $$Employee charitable fund, not a direct grant that covers 100% of a new ask.$$, null,
  $$Default exclude through 2028 unless the user overrides.$$, $$Occupied by the Jigsaw commitment.$$, array[$$Jigsaw$$],
  false, $$Excluded twice: employee charity fund, and occupied by Jigsaw.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$aldi-ireland$$, $$Aldi Ireland$$, $$corporate$$, $$retail$$,
  $$other$$, $$staff_vote_poll$$, $$staff_vote$$,
  $$medium$$, $$https://www.aldi.ie/$$, 403,
  array[$$community$$], '{}', $$National retailer. Canon default is the employee charity-partner route. The homepage returned 403 to an automated check, so the link is not rendered.$$,
  null, null, null,
  $$Treat as a staff charity partnership until a current page shows a direct grant route.$$, null,
  $$Default exclude.$$, $$Do not spend lean-team time on a popularity route.$$, '{}',
  false, $$No occupied-door claim is stored, because a current charity partner was not verified in this pass.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$tesco-ireland$$, $$Tesco Ireland$$, $$corporate$$, $$retail$$,
  $$other$$, $$staff_vote_poll$$, $$staff_vote$$,
  $$medium$$, $$https://tescoireland.ie/sustainability/places/charity-partnerships$$, 403,
  array[$$community$$, $$children$$], '{}', $$Colleague and customer charity-partner programme. The partnerships URL returned 403 to an automated check, so it is not rendered.$$,
  null, null, null,
  $$Colleague and customer fundraising, not a direct grant that covers 100% of a project.$$, null,
  $$Default exclude.$$, $$Poor fit for a lean team.$$, '{}',
  false, $$Public pages have described Children's Health Foundation as the current partner and Aware as a past partner. Aware is not stored as a current lock-in.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.irish_funders (
  id, name, kind, sector, archetype, decision_route, priority, ireland_confidence,
  website_url, last_http_status, themes, counties, footprint, footprint_url,
  recent_hook, recent_hook_url, co_funding_plain, deadline, deadline_note, budget_note,
  occupied_by, default_include, notes
) values (
  $$aviva-ireland$$, $$Aviva Ireland$$, $$corporate$$, $$insurance$$,
  $$other$$, $$staff_vote_poll$$, $$staff_vote$$,
  $$high$$, $$https://www.aviva.ie/$$, 200,
  array[$$community$$], '{}', $$Irish insurer site returned 200.$$,
  $$https://www.aviva.ie/$$, null, null,
  $$Do not assume a direct grant. Community funds in this sector are often public votes.$$, null,
  $$Default exclude until someone confirms a direct decision route and includes the row.$$, $$Popularity route unless proved otherwise.$$, '{}',
  false, $$Tagged staff_vote_poll because Aviva community funds are commonly public votes. Override only after reading the current Irish criteria.$$
) on conflict (id) do update set
  name = excluded.name,
  notes = excluded.notes,
  last_http_status = excluded.last_http_status,
  occupied_by = excluded.occupied_by,
  recent_hook = excluded.recent_hook,
  updated_at = now();

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$cfi-portal$$, $$community-foundation-ireland$$, $$Community Foundation Ireland grants portal$$, $$Open grant rounds$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://www.communityfoundation.ie/apply-for-funding/$$,
  null, null, $$Applications go through the grants portal, not email.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$rethink-portal$$, $$rethink-ireland$$, $$Rethink Ireland open funds$$, $$Applications$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://rethinkireland.ie/open-funds/$$,
  null, null, $$Use the live fund page. Do not invent an inbox.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$clare-portal$$, $$clare-communities-fund$$, $$Clare Communities Fund application$$, $$Open call$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://rethinkireland.ie/current_fund/clare-communities-fund-round-2/$$,
  null, null, $$County Clare only. The HTML fetched on 13 December 2026 did not contain a fundraising email, so none is stored.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$pfizer-switchboard$$, $$pfizer-ireland$$, null, $$Pfizer Healthcare Ireland general switchboard$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://www.pfizer.ie/contact-us$$,
  $$Pfizer Ireland Corporate Affairs$$, $$+353 1 4676500$$, $$Ringsend general line, printed on the contact page. The same page also prints a media inbox and says it is for journalists only. That inbox is not stored and is not a fundraising route.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$medtronic-switchboard$$, $$medtronic$$, null, $$Principal executive office, Parkmore, Galway$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://www.medtronic.com/en-ie/our-company/locations.html$$,
  $$Medtronic Ireland Corporate Affairs Galway$$, $$+353 1 4381700$$, $$The locations page prints this phone beside Building 2, Parkmore Business Park West, Co. Galway. No fundraising email is printed there.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$vodafone-liz-roche$$, $$vodafone-ireland-foundation$$, $$Liz Roche$$, $$Head of Vodafone Foundation$$,
  null, $$NAME_VERIFIED_NEEDS_INTRO$$, $$https://rethinkireland.ie/awarded_fund/hi-digital-fund/$$,
  $$Liz Roche Vodafone Foundation Ireland$$, null, $$Named in a Rethink Ireland caption for the Hi Digital Fund awards. No email was on that page. Ask for a warm introduction.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$boston-locations$$, $$boston-scientific$$, null, $$Published Irish manufacturing sites$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://www.bostonscientific.com/en-US/about-us/locations.html$$,
  $$Boston Scientific Ireland Corporate Affairs$$, null, $$The locations page lists Clonmel, Cork (Model Farm Road), and Galway (Ballybrit). No Irish fundraising email is printed in that list.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.funder_contacts (
  id, funder_id, name, title, email, confidence, source_url, linkedin_query, switchboard, note
) values (
  $$laya-site$$, $$laya-healthcare$$, null, $$Public website$$,
  null, $$VERIFIED_INBOX_OR_PORTAL$$, $$https://www.layahealthcare.ie/$$,
  $$Laya Healthcare Corporate Affairs$$, null, $$No personal fundraising email is stored. Confirm a current contact on the site or the Lobbying Register before writing.$$
) on conflict (id) do update set
  email = excluded.email,
  confidence = excluded.confidence,
  note = excluded.note;

insert into public.occupied_doors (corporate_id, locked_with, detail, source_url, last_http_status)
select $$electric-ireland$$, $$Pieta$$, $$Electric Ireland has supported Pieta's Darkness Into Light since 2013. In April 2026 the company said the sponsorship was renewed for another three years.$$, $$https://www.electricireland.ie/residential/about-us/our-sponsorships/darkness-into-light$$, 200
where not exists (
  select 1 from public.occupied_doors
  where corporate_id = $$electric-ireland$$ and locked_with = $$Pieta$$
);

insert into public.occupied_doors (corporate_id, locked_with, detail, source_url, last_http_status)
select $$applegreen$$, $$Jigsaw$$, $$Applegreen's charitable fund page states a 2026–2028 commitment to raise at least €1 million for Jigsaw.$$, $$https://applegreenstores.com/charity/$$, 200
where not exists (
  select 1 from public.occupied_doors
  where corporate_id = $$applegreen$$ and locked_with = $$Jigsaw$$
);

insert into public.occupied_doors (corporate_id, locked_with, detail, source_url, last_http_status)
select $$lidl-ireland$$, $$Family Carers Ireland$$, $$Lidl Ireland said in March 2026 that a partnership announced in November 2024, with a €1 million target set through 2027, had already raised that amount.$$, $$https://corporate.lidl.ie/press-room/pressreleases/2026/fci-1m-reached$$, 200
where not exists (
  select 1 from public.occupied_doors
  where corporate_id = $$lidl-ireland$$ and locked_with = $$Family Carers Ireland$$
);
