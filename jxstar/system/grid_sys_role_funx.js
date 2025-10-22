Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'设置ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_user_funx__user_funx_id',type:'string'}},
	{col:{header:'数据权限SQL', width:276, sortable:true}, field:{name:'sys_user_funx__ext_sql',type:'string'}},
	{col:{header:'角色功能ID', width:147, sortable:true, colindex:10000}, field:{name:'sys_user_funx__role_fun_id',type:'string'}},
	{col:{header:'功能ID', width:132, sortable:true, colindex:10000}, field:{name:'sys_user_funx__fun_id',type:'string'}},
	{col:{header:'用户ID', width:138, sortable:true, colindex:10000}, field:{name:'sys_user_funx__user_id',type:'string'}},
	{col:{header:'显示子功能ID', width:191, sortable:true}, field:{name:'sys_user_funx__ext_subid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '0',
		isshow: '1',
		funid: 'sys_role_funx'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}