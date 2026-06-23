import React from "react";
import { Link, useLoaderData } from "react-router";

const Github = () => {
  let data = useLoaderData();
  return (
    <div className="max-w-xs mx-auto bg-[#0d1117] border border-[#30363d] rounded-xl p-4 font-sans text-[#c9d1d9] shadow-xl m-5">
      <div className="flex items-center gap-3">
        <img
          className="w-12 h-12 rounded-full border border-[#30363d]"
          src={data.avatar_url}
          alt="Avatar"
        />
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-bold text-white truncate">{data.name}</h2>
          <p className="text-xs text-[#8b949e] truncate">@{data.login}</p>
        </div>

        <Link
          to={`https://github.com/${data.login}`}
          className="px-2.5 py-1 text-xs font-medium text-white bg-[#21262d] hover:bg-[#30363d] border border-[#f0f6fc1a] rounded-md transition-colors"
        >
          View
        </Link>
      </div>
      <div className="flex gap-4 mt-3 pt-3 border-t border-[#21262d] text-xs">
        <div>
          <span className="font-semibold text-white">{data.public_repos}</span>{" "}
          <span className="text-[#8b949e]">Repos</span>
        </div>
        <div>
          <span className="font-semibold text-white">{data.followers}</span>{" "}
          <span className="text-[#8b949e]">Followers</span>
        </div>
        <div>
          <span className="font-semibold text-white">{data.following}</span>{" "}
          <span className="text-[#8b949e]">Following</span>
        </div>
      </div>
    </div>
  );
};

export default Github;
