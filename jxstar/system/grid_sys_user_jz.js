Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'账号', width:100, sortable:true}, field:{name:'sys_user__user_code',type:'string'}},
	{col:{header:'姓名', width:135, sortable:true}, field:{name:'sys_user__user_name',type:'string'}},
	{col:{header:'所属部门', width:209, sortable:true}, field:{name:'sys_dept__dept_name',type:'string'}},
	{col:{header:'职务', width:186, sortable:true}, field:{name:'sys_user__duty',type:'string'}},
	{col:{header:'部门ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_user__dept_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sys_user_jz'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}