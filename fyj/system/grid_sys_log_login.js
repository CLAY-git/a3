Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'账号', width:129, sortable:true}, field:{name:'sys_user__user_code',type:'string'}},
	{col:{header:'姓名', width:243, sortable:true}, field:{name:'sys_user__user_name',type:'string'}},
	{col:{header:'登录时间', width:206, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'sys_log_login__login_date',type:'date'}},
	{col:{header:'登出时间', width:201, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'sys_log_login__logout_date',type:'date'}},
	{col:{header:'用户ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_log_login__user_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_log_login__log_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sys_log_login'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}