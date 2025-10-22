Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*部门编码', width:144, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:20, allowBlank:false
		})}, field:{name:'sys_dept__dept_code',type:'string'}},
	{col:{header:'*部门名称', width:182, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:100, allowBlank:false
		})}, field:{name:'sys_dept__dept_name',type:'string'}},
	{col:{header:'备注', width:184, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'sys_dept__memo',type:'string'}},
	{col:{header:'是否注销', width:67, sortable:true, hidden:true, defaultval:'0'}, field:{name:'sys_dept__is_novalid',type:'string'}},
	{col:{header:'部门ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_dept__dept_id',type:'string'}},
	{col:{header:'部门级别', width:100, sortable:true, colindex:10000, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'sys_dept__dept_level',type:'int'}},
	{col:{header:'父级编码', width:100, sortable:true, hidden:true}, field:{name:'sys_dept__father_code',type:'string'}},
	{col:{header:'是否处理导入', width:100, sortable:true, hidden:true}, field:{name:'sys_dept__imp_state',type:'string'}},
	{col:{header:'处理导入前id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_dept__old_deptid',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'sys_dept__fyj_modify_userid',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'sys_dept__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'sys_dept__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'sys_dept__fyj_edit_dept',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'sys_dept__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:165, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'sys_dept__fyj_modify_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'sys_dept__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'sys_dept__fyj_edit_deptid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'sys_dept'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}