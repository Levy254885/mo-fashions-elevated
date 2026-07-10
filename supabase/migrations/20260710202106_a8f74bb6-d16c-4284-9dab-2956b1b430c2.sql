
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.grant_admin_on_verify() from public, anon, authenticated;
revoke execute on function public.tg_touch_updated_at() from public, anon, authenticated;
revoke execute on function public.has_role(uuid, app_role) from public, anon;
