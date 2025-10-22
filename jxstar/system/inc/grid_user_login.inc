	config.param.selectModel = 'row';
	cols[cols.length] = {col:
		{header:jx.project.tip149, width:50, xtype:'actioncolumn', align:'center', items:[{//'上传'
				icon: 'resources/images/icons/button/upload.gif',
				tooltip: jx.project.tip149,//'下线',
				handler: function(grid, rowIndex, colIndex) {
                    var login_id = grid.store.data.items[rowIndex].data.sys_user_login__login_id;
                    var params = "funid=sys_user_login&eventcode=offline&login_id="+login_id;
                    var hdcall = function(){
                        grid.getStore().reload();
                    }
                    Request.postRequest(params, hdcall);
				}
			}]
		}
	};