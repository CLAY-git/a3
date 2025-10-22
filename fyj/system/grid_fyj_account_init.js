Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*资金账户', width:195, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:100,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_funds_account", "layoutPage":"", "sourceField":"fyj_funds_account.fyj_account_name;fyj_account_code;fyj_account_id", "targetField":"fyj_account_init.fyj_account_name;fyj_account_code;fyj_account_id", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_account_init.fyj_account_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_account_init_editgrid');
			}
		})}, field:{name:'fyj_account_init__fyj_account_name',type:'string'}},
	{col:{header:'资金账户编码', width:168, sortable:true}, field:{name:'fyj_account_init__fyj_account_code',type:'string'}},
	{col:{header:'*期初金额', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_account_init__fyj_init_money',type:'float'}},
	{col:{header:'摘要', width:296, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_account_init__fyj_summary',type:'string'}},
	{col:{header:'资金账户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_init__fyj_account_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_account_init__init_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_account_init'
	};
	
	
	config.eventcfg = {
    syncdata: function(){
        var self = this;
        var hdcall = function(){
            var params = 'funid=fyj_account_init&eventcode=syncdata';
            var endcall = function(data) {
                self.grid.getStore().reload();
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.tip48, function(btn) {//确认同步初始化数据？
			if (btn == 'yes') hdcall();
		});
    }
}
		
	return new Jxstar.GridNode(config);
}