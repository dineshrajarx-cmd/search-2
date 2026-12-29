begin;
create extension if not exists pg_jsonschema with schema extensions;

-- This role can execute table writes only through the narrowly granted function.
create role search_session_writer nologin nobypassrls;
grant search_session_writer to postgres;
grant usage on schema public, auth, extensions to search_session_writer;
grant execute on function auth.uid() to search_session_writer;

create function public.search_mix_total(m jsonb) returns numeric
language sql immutable strict set search_path = '' as $$
  select sum(value::numeric) from pg_catalog.jsonb_array_elements_text(m)
$$;

create table public.presentation_sessions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  state jsonb not null,
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  check (octet_length(state::text) <= 16384),
  check (extensions.jsonb_matches_schema($schema$
{
 "type": "object",
 "properties": {
  "schemaVersion": {
   "const": 1
  },
  "chapter": {
   "type": "integer",
   "minimum": 0,
   "maximum": 12
  },
  "chapters": {
   "type": "object",
   "properties": {
    "stage": {
     "type": "integer",
     "minimum": 0,
     "maximum": 2
    },
    "conclusion": {
     "type": "boolean"
    },
    "audience": {
     "enum": [
      "Business owners",
      "Learners"
     ]
    },
    "query": {
     "enum": [
      "Business",
      "Career"
     ]
    },
    "objective": {
     "enum": [
      "Authority",
      "Service leads",
      "Course interest",
      "Discovery"
     ]
    },
    "mix": {
     "type": "array",
     "items": {
      "type": "integer",
      "minimum": 0,
      "maximum": 20
     },
     "minItems": 7,
     "maxItems": 7
    },
    "checklist": {
     "type": "boolean"
    },
    "lab": {
     "type": "object",
     "properties": {
      "filter": {
       "enum": [
        "All",
        "GEO",
        "Search behaviour",
        "AI Search",
        "Business",
        "Technical SEO",
        "AI content",
        "Updates",
        "Career",
        "Local SEO"
       ]
      },
      "selected": {
       "enum": [
        null,
        "01",
        "02",
        "03",
        "04",
        "05",
        "06",
        "07",
        "08",
        "09",
        "10",
        "11",
        "12"
       ]
      },
      "series": {
       "type": "boolean"
      },
      "reel": {
       "type": "integer",
       "minimum": 0,
       "maximum": 3
      }
     },
     "required": [
      "filter",
      "selected",
      "series",
      "reel"
     ],
     "additionalProperties": false,
     "allOf": [
      {
       "if": {
        "properties": {
         "selected": {
          "const": "01"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "GEO"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "02"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Search behaviour"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "03"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "AI Search"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "04"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Business"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "05"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "GEO"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "06"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Technical SEO"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "07"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "AI content"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "08"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Business"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "09"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Updates"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "10"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Career"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "11"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "GEO"
          ]
         }
        }
       }
      },
      {
       "if": {
        "properties": {
         "selected": {
          "const": "12"
         }
        }
       },
       "then": {
        "properties": {
         "filter": {
          "enum": [
           "All",
           "Local SEO"
          ]
         }
        }
       }
      }
     ]
    },
    "cadence": {
     "enum": [
      3,
      5
     ]
    },
    "week": {
     "type": "boolean"
    },
    "lane": {
     "enum": [
      "Service",
      "Course"
     ]
    },
    "metrics": {
     "type": "boolean"
    },
    "milestone": {
     "type": "integer",
     "minimum": 0,
     "maximum": 3
    },
    "discussion": {
     "type": "boolean"
    },
    "final": {
     "type": "boolean"
    }
   },
   "required": [
    "stage",
    "conclusion",
    "audience",
    "query",
    "objective",
    "mix",
    "checklist",
    "lab",
    "cadence",
    "week",
    "lane",
    "metrics",
    "milestone",
    "discussion",
    "final"
   ],
   "additionalProperties": false
  }
 },
 "required": [
  "schemaVersion",
  "chapter",
  "chapters"
 ],
 "additionalProperties": false
}
$schema$::json,state)),
  check (public.search_mix_total(state #> '{chapters,mix}') = 20)
);
alter table public.presentation_sessions enable row level security;
revoke all on public.presentation_sessions from public, anon, authenticated, service_role;
grant select (id,state,revision,updated_at) on public.presentation_sessions to authenticated,service_role;
grant select,insert,update on public.presentation_sessions to search_session_writer;
create policy own_read on public.presentation_sessions for select to authenticated,search_session_writer using (owner_id=auth.uid());
create policy own_create on public.presentation_sessions for insert to search_session_writer with check (owner_id=auth.uid());
create policy own_update on public.presentation_sessions for update to search_session_writer using (owner_id=auth.uid()) with check (owner_id=auth.uid());

create function public.save_search_session(p_id uuid,p_revision bigint,p_state jsonb)
returns table(id uuid,state jsonb,revision bigint,updated_at timestamptz)
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Sign-in required'; end if;
  if p_id is null then
    if p_revision is distinct from 0 then raise exception 'Invalid initial revision'; end if;
    return query insert into public.presentation_sessions as s (owner_id,state)
      values(auth.uid(),p_state) returning s.id,s.state,s.revision,s.updated_at;
  else
    return query update public.presentation_sessions as s
      set state=p_state,revision=s.revision+1,updated_at=clock_timestamp()
      where s.id=p_id and s.owner_id=auth.uid() and s.revision=p_revision
      returning s.id,s.state,s.revision,s.updated_at;
  end if;
end $$;
grant create on schema public to search_session_writer;
alter function public.save_search_session(uuid,bigint,jsonb) owner to search_session_writer;
revoke create on schema public from search_session_writer;
revoke all on function public.save_search_session(uuid,bigint,jsonb) from public,anon,service_role;
grant execute on function public.save_search_session(uuid,bigint,jsonb) to authenticated;
commit;
