config.eventcfg = {
    dataImportParam: function() {
        var pg = JxUtil.getParentGrid(this.grid);
        var records = pg.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var house_id = records[0].get('fyj_product_pd__fyj_house_id');
        var pd_state = records[0].get('fyj_product_pd__fyj_pd_state');
        if(pd_state == '2'){
            JxHint.alert(jx.project.tip97);//该盘点正在盘点中，不能导入
            return;
        }
        var options = {
            whereSql: 'fyj_product_store.fyj_house_id = ?',
            whereValue: house_id,
            whereType: 'string'
        };
        return options;
    },
    pcSetPdNum: function() {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var data = record.data;
        var keyid = data.fyj_product_pd_det__fyj_det_id;
        var fyj_use_sn = data.fyj_product_pd_det__fyj_use_sn;
        if(fyj_use_sn == '1'){
            JxHint.alert(jx.project.tip98);//此货品开启了序列号管理，请扫描序列号
            return false;
        }
        this.create_Window(keyid);
    },
    create_Window: function(keyid) {
		var Form = new Ext.form.FormPanel({
			id: 'node_delivery_form',
			style: 'padding:20px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
               {xtype:'numberfield', fieldLabel:jx.project.tip99, name:'fyj_product_pd_det__fyj_pd_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'80%', maxLength:22},
			]
		});
		//添加缺省值
		var form = Form.getForm();
			
		var self = this;
	//创建对话框
		var win = new Ext.Window({
			title:	jx.project.tip100,
			layout:'fit',
			width:600,
			height:220,
			resizable: false,
			modal: true,
			closeAction:'close',
			items:[Form],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exe_Check(keyid,form);
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    exe_Check: function(keyid,form) {	
		var self = this;
		var fyj_pd_num = form.findField('fyj_product_pd_det__fyj_pd_num').getValue();
		if(fyj_pd_num==null || fyj_pd_num==''){
			JxHint.alert(jx.project.tip101);//请填写正确的盘点数量!
			return false;
		}
        if(parseFloat(fyj_pd_num)<0){
            JxHint.alert(jx.project.tip101);//请填写正确的盘点数量!
			return false;
        }
		var params = 'funid=fyj_product_pd_det&eventcode=pcSetPdNum&keyid='+ keyid +'&fyj_pd_num='+fyj_pd_num;
		var endcall = function(data) {
			//重新加载数据
			self.grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	},
    //查看序列号
    showCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var data = record.data;
        var src_id = data.fyj_product_pd_det__fyj_det_id;
        var fyj_det_id = data.fyj_product_pd_det__fyj_det_id;
        var fyj_use_sn = data.fyj_product_pd_det__fyj_use_sn;
        var fyj_product_id = data.fyj_product_pd_det__fyj_product_id;
        var fyj_batch_code = data.fyj_product_pd_det__fyj_batch_code;
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pg = JxUtil.getParentGrid(self.grid,true);
        var records = pg.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_auditing = records[0].get('fyj_product_pd__fyj_auditing');
        var fyj_pd_id = records[0].get('fyj_product_pd__fyj_pd_id');
        window.main_id = fyj_pd_id;
        window.auditing = fyj_auditing;
        window.src_id = fyj_det_id;
        window.grid = self.grid;
        window.fyj_product_id = fyj_product_id;
        window.fyj_batch_code = fyj_batch_code;
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
		var where_type = 'string';
		var where_value = src_id;
        //加载数据
		var hdcall = function(grid) {
			//设置外键值与目标功能ID
			grid.destGrid = self.grid;
			//删除GRID的自定义参数
			grid.on('beforedestroy', function(gp){
				gp.destSrcdetId = null;		delete gp.destSrcdetId;
				gp.destSrcId = null;		delete gp.destSrcId;
				gp.destGrid = null;			delete gp.destGrid;
   				gp = null;
				return true;
			});	
			//显示数据
			JxUtil.delay(500, function(){
                grid.fkValue = src_id;
				Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
			});
		};

		//打开&显示序列号
		var define = Jxstar.findNode('fyj_order_sn_pd');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
}